import test from "node:test";
import assert from "node:assert/strict";
import { deploymentConfig, DEFAULT_SITE_URL } from "../config/deployment.mjs";

test("safe defaults, production and Vercel preview precedence", () => {
  assert.equal(deploymentConfig({}).url, DEFAULT_SITE_URL);
  assert.equal(deploymentConfig({}).indexable, false);
  assert.equal(deploymentConfig({SITE_ENV:"production", NODE_ENV:"production"}).indexable, true);
  assert.equal(deploymentConfig({SITE_ENV:"production", NODE_ENV:"development"}).indexable, false);
  for (const VERCEL_ENV of ["preview","development"]) {
    const config=deploymentConfig({VERCEL_ENV,SITE_ENV:"production",ENABLE_VERCEL_ANALYTICS:"true",GOOGLE_SITE_VERIFICATION:"unit-test-fixture"});
    assert.equal(config.indexable,false); assert.equal(config.analytics,false); assert.equal(config.googleVerification,undefined);
  }
  assert.throws(()=>deploymentConfig({VERCEL:"1"}));
});
test("analytics requires explicit hosted-production opt in", () => {
  for (const env of [{},{SITE_ENV:"production",ENABLE_VERCEL_ANALYTICS:"true"},{VERCEL_ENV:"production"},{VERCEL_ENV:"preview",ENABLE_VERCEL_ANALYTICS:"true"}]) assert.equal(deploymentConfig(env).analytics,false);
  assert.equal(deploymentConfig({VERCEL_ENV:"production",ENABLE_VERCEL_ANALYTICS:"true"}).analytics,true);
  assert.throws(()=>deploymentConfig({ENABLE_VERCEL_ANALYTICS:"yes"}));
});
test("canonical rejects unsafe origins and supports one-variable domain migration", () => {
  for(const url of ["http://localhost:3000","https://127.0.0.1","https://192.168.1.1","https://[::1]","https://example.com","https://x.invalid","https://x.local","https://user:pass@domain.org","https://domain.org:444","https://domain.org/path","https://domain.org?preview=1","https://domain.org#top"]) assert.throws(()=>deploymentConfig({NEXT_PUBLIC_SITE_URL:url}));
  assert.equal(deploymentConfig({NEXT_PUBLIC_SITE_URL:"https://custom-domain.org/"}).url,"https://custom-domain.org");
});
test("verification accepts a value only and is omitted outside production", () => {
  assert.equal(deploymentConfig({SITE_ENV:"production",GOOGLE_SITE_VERIFICATION:"unit-test-fixture"}).googleVerification,"unit-test-fixture");
  assert.equal(deploymentConfig({SITE_ENV:"production"}).googleVerification,undefined);
  assert.throws(()=>deploymentConfig({GOOGLE_SITE_VERIFICATION:'<meta name="google-site-verification">'}));
});

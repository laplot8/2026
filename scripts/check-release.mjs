import nextEnv from "@next/env";
import { deploymentConfig } from "../config/deployment.mjs";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
nextEnv.loadEnvConfig(process.cwd());
try {
  const config = deploymentConfig({ ...process.env, NODE_ENV: "production" });
  if (process.argv.includes("--production")) assert.equal(config.indexable, true, "Production release requires VERCEL_ENV=production or SITE_ENV=production.");
  if (process.argv.includes("--built")) {
    for (const route of ["index", "privacy", "cookies", "accessibility", "sources", "site-notice"]) {
      const html = readFileSync(`.next/server/app/${route}.html`, "utf8");
      const path = route === "index" ? "/" : `/${route}`;
      const canonical = html.match(/<link rel="canonical" href="([^"]+)"/);
      assert.ok(canonical, `Missing canonical: ${route}`);
      assert.equal(new URL(canonical[1]).href, new URL(path, config.url).href);
      assert.ok(html.includes(`name="robots" content="${config.indexable ? "index" : "noindex"}, follow"`), `Index policy mismatch: ${route}`);
      const google = html.match(/name="google-site-verification" content="([^"]+)"/);
      assert.equal(google?.[1], config.googleVerification, "Verification mismatch");
      for (const match of html.matchAll(/(?:property="og:(?:url|image)"|name="twitter:image") content="([^"]+)"/g)) {
        assert.equal(new URL(match[1]).origin, config.url, "Social URL origin mismatch");
      }
    }
    const html = readFileSync(".next/server/app/index.html", "utf8");
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"];
    for (const item of graph) assert.equal(new URL(item["@id"]).origin, config.url);
    assert.equal(graph.find(item => item["@type"] === "Person").birthDate, undefined);
    assert.equal((html.match(/<h1\b/g) || []).length, 1);
    const robots = readFileSync(".next/server/app/robots.txt.body", "utf8");
    const sitemap = readFileSync(".next/server/app/sitemap.xml.body", "utf8");
    assert.equal(robots.includes(`Sitemap: ${config.url}/sitemap.xml`), config.indexable);
    const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)];
    assert.equal(locations.length, config.indexable ? 6 : 0);
    for (const [, location] of locations) assert.equal(new URL(location).origin, config.url);
    const routes = JSON.parse(readFileSync(".next/routes-manifest.json", "utf8"));
    const noindex = routes.headers.some(rule => rule.headers.some(header => header.key.toLowerCase() === "x-robots-tag" && header.value.includes("noindex")));
    assert.equal(noindex, !config.indexable, "HTTP indexing policy mismatch");
  }
  console.log(`Release checks passed: ${config.url}; ${config.environment}; ${config.indexable ? "index" : "noindex"}; analytics ${config.analytics ? "enabled" : "off"}.`);
} catch (error) {
  console.error(`Release blocked: ${error.message}`);
  process.exitCode = 1;
}

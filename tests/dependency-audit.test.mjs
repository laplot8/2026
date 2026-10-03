import test from "node:test";
import assert from "node:assert/strict";
import { evaluateAudit } from "../scripts/audit-dependencies.mjs";

const now = Date.parse("2026-10-04T00:00:00Z");
function fixture() {
  const names = ["braces", "micromatch", "fast-glob", "@next/eslint-plugin-next", "eslint-config-next"];
  const packages = {};
  const vulnerabilities = {};
  for (const [index, name] of names.entries()) {
    const path = `node_modules/${name}`;
    packages[path] = { dev: true };
    vulnerabilities[name] = { severity: "high", nodes: [path], via: index ? [names[index - 1]] : [{ name: "braces", severity: "high", url: "https://github.com/advisories/GHSA-vfj7-8cjw-p6xm" }] };
  }
  return { lock: { packages }, report: { auditReportVersion: 2, vulnerabilities, metadata: { vulnerabilities: { info: 0, low: 0, moderate: 0, high: 5, critical: 0, total: 5 } } } };
}

test("only the documented development chain can use the temporary exception", () => {
  const { report, lock } = fixture();
  const outcome = evaluateAudit(report, lock, now);
  assert.deepEqual(outcome.blocked, []);
  assert.equal(outcome.exceptions.length, 5);
  lock.packages["node_modules/braces"].dev = false;
  assert.equal(evaluateAudit(report, lock, now).blocked.length, 5);
});

test("new advisories and critical severity on the same packages are blocked", () => {
  const { report, lock } = fixture();
  report.vulnerabilities.braces.via.push({ name: "braces", severity: "high", url: "https://github.com/advisories/another-advisory" });
  assert.equal(evaluateAudit(report, lock, now).blocked.length, 5);
  report.vulnerabilities.braces.via.pop();
  report.vulnerabilities.braces.severity = "critical";
  report.metadata.vulnerabilities.high = 4;
  report.metadata.vulnerabilities.critical = 1;
  assert.equal(evaluateAudit(report, lock, now).blocked.length, 5);
});

test("unknown packages and expired exceptions fail the policy", () => {
  const { report, lock } = fixture();
  report.vulnerabilities.other = { severity: "high", nodes: ["node_modules/other"], via: ["braces"] };
  lock.packages["node_modules/other"] = { dev: true };
  report.metadata.vulnerabilities.high = 6;
  assert.deepEqual(evaluateAudit(report, lock, now).blocked, ["other"]);
  assert.equal(evaluateAudit(report, lock, Date.parse("2026-11-03T00:00:00Z")).blocked.length, 6);
});

test("audit errors, inconsistent reports, cycles and missing paths are not accepted", () => {
  const { report, lock } = fixture();
  assert.throws(() => evaluateAudit({ error: {} }, lock, now));
  assert.throws(() => evaluateAudit({ ...report, auditReportVersion: 1 }, lock, now));
  report.metadata.vulnerabilities.high = 0;
  assert.throws(() => evaluateAudit(report, lock, now));
  report.metadata.vulnerabilities.high = 5;
  report.vulnerabilities.braces.via = ["micromatch"];
  assert.equal(evaluateAudit(report, lock, now).blocked.length, 5);
  report.vulnerabilities.braces.via = fixture().report.vulnerabilities.braces.via;
  delete lock.packages["node_modules/braces"];
  assert.equal(evaluateAudit(report, lock, now).blocked.length, 5);
});

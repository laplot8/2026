import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";

const advisoryUrl = "https://github.com/advisories/GHSA-vfj7-8cjw-p6xm";
const expiresAt = Date.parse("2026-11-03T00:00:00Z");
const allowedPackages = new Set(["eslint-config-next", "@next/eslint-plugin-next", "fast-glob", "micromatch", "braces"]);

export function evaluateAudit(report, lock, now = Date.now()) {
  if (report.error || report.auditReportVersion !== 2 || !report.vulnerabilities || !report.metadata?.vulnerabilities) {
    throw new Error("npm audit returned an error or an unsupported/incomplete report.");
  }
  if (!lock.packages || !Number.isFinite(now)) throw new Error("Missing lockfile packages or invalid review time.");

  const findings = report.vulnerabilities;
  const blocked = [];
  const exceptions = [];
  function isException(name, seen = new Set()) {
    const finding = findings[name];
    if (!finding || seen.has(name) || !allowedPackages.has(name) || now >= expiresAt || finding.severity !== "high") return false;
    if (!finding.nodes?.length || !finding.via?.length) return false;
    if (!finding.nodes.every(path => path === `node_modules/${name}` && lock.packages[path]?.dev === true)) return false;
    const visited = new Set([...seen, name]);
    return finding.via.every(via => typeof via === "string"
      ? isException(via, visited)
      : name === "braces" && via.name === "braces" && via.url === advisoryUrl && via.severity === "high");
  }
  for (const [name, finding] of Object.entries(findings)) {
    if (!["info", "low", "moderate", "high", "critical"].includes(finding.severity)) throw new Error(`Unknown severity for ${name}.`);
    if (!["high", "critical"].includes(finding.severity)) continue;
    (isException(name) ? exceptions : blocked).push(name);
  }
  const reported = report.metadata.vulnerabilities;
  if (reported.high + reported.critical !== blocked.length + exceptions.length) throw new Error("Audit summary and findings disagree.");
  return { blocked, exceptions, summary: reported };
}

function main() {
  if (!process.env.npm_execpath) throw new Error("Run through npm run audit:dependencies.");
  const result = spawnSync(process.execPath, [process.env.npm_execpath, "audit", "--json"], {
    encoding: "utf8", timeout: 90_000, maxBuffer: 5_000_000,
  });
  if (result.error || ![0, 1].includes(result.status)) throw new Error("npm audit could not complete; dependency verification failed.");
  const report = JSON.parse(result.stdout);
  const lock = JSON.parse(readFileSync(new URL("../package-lock.json", import.meta.url), "utf8"));
  const outcome = evaluateAudit(report, lock);
  console.log("npm audit totals:", outcome.summary);
  if (outcome.exceptions.length) console.warn(`TEMPORARY DEV-ONLY EXCEPTION (${advisoryUrl}, expires 2026-11-03 UTC): ${outcome.exceptions.join(", ")}. See SECURITY.md. Vulnerable tooling remains installed.`);
  if (outcome.blocked.length) {
    console.error("Blocked high/critical findings:", outcome.blocked.join(", "));
    process.exitCode = 1;
  } else console.log("Dependency policy passed; no unexcepted high/critical findings.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try { main(); } catch (error) { console.error(error.message); process.exitCode = 1; }
}

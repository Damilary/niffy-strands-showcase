import { execFileSync } from "node:child_process";
import { readFileSync, statSync } from "node:fs";
import { extname, resolve } from "node:path";

const repoRoot = resolve(import.meta.dirname, "..", "..");
const scannerPath = "storefront/scripts/security-scan.mjs";
const maxFileBytes = 2 * 1024 * 1024;
const textExtensions = new Set([
  "",
  ".cjs",
  ".css",
  ".env",
  ".example",
  ".html",
  ".js",
  ".json",
  ".jsx",
  ".md",
  ".mjs",
  ".ps1",
  ".py",
  ".sh",
  ".sql",
  ".toml",
  ".ts",
  ".tsx",
  ".txt",
  ".yaml",
  ".yml",
]);

const secretRules = [
  ["private-key", /-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/],
  ["github-token", /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{30,}\b/],
  ["github-fine-grained-token", /\bgithub_pat_[A-Za-z0-9_]{40,}\b/],
  ["google-api-key", /\bAIza[0-9A-Za-z_-]{30,}\b/],
  ["aws-access-key", /\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/],
  ["slack-token", /\bxox[baprs]-[A-Za-z0-9-]{20,}\b/],
  ["stripe-live-secret", /\bsk_live_[A-Za-z0-9]{20,}\b/],
  ["paystack-live-secret", /\bsk_live_[A-Za-z0-9]{20,}\b/],
  [
    "generic-secret-assignment",
    /\b(?:API_KEY|ACCESS_TOKEN|AUTH_TOKEN|CLIENT_SECRET|SECRET_KEY|PASSWORD)\b\s*[:=]\s*["'][^"'\r\n]{16,}["']/i,
  ],
];

const reviewRules = [
  ["dynamic-code-execution", /\b(?:eval|Function)\s*\(/],
  ["raw-html-injection", /dangerouslySetInnerHTML/],
  ["shell-execution", /\b(?:exec|execSync)\s*\(/],
];

function trackedFiles() {
  const output = execFileSync("git", ["ls-files", "-z"], {
    cwd: repoRoot,
    encoding: "utf8",
  });
  return output.split("\0").filter(Boolean);
}

function shouldScan(relativePath) {
  if (
    relativePath === scannerPath ||
    relativePath.endsWith("package-lock.json")
  )
    return false;
  const extension = extname(relativePath).toLowerCase();
  return textExtensions.has(extension);
}

const failures = [];
const reviews = [];

for (const relativePath of trackedFiles()) {
  if (!shouldScan(relativePath)) continue;
  const absolutePath = resolve(repoRoot, relativePath);
  if (statSync(absolutePath).size > maxFileBytes) continue;

  const lines = readFileSync(absolutePath, "utf8").split(/\r?\n/);
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    for (const [kind, pattern] of secretRules) {
      if (pattern.test(line))
        failures.push({ relativePath, line: index + 1, kind });
    }
    for (const [kind, pattern] of reviewRules) {
      if (pattern.test(line))
        reviews.push({ relativePath, line: index + 1, kind });
    }
  }
}

for (const finding of reviews) {
  console.warn(
    `review: ${finding.relativePath}:${finding.line} [${finding.kind}]`,
  );
}

if (failures.length > 0) {
  for (const finding of failures) {
    console.error(
      `blocked: ${finding.relativePath}:${finding.line} [${finding.kind}]`,
    );
  }
  console.error(
    `Security scan failed with ${failures.length} high-confidence finding(s).`,
  );
  process.exit(1);
}

console.log(
  `Security scan passed. ${reviews.length} review-only code pattern(s) reported.`,
);

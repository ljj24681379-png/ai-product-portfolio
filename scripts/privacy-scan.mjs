import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const textExtensions = new Set([".md", ".html", ".js", ".json", ".txt", ".css"]);

const blockedPatterns = [
  /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i,
  /\b1[3-9]\d{9}\b/,
  /\b\d{3}[- ]?\d{4}[- ]?\d{4}\b/,
  /qq\.com/i,
  /微信|手机|电话|邮箱|身份证|候选人|简历原文|真实姓名/i
];

const allowedFiles = new Set([
  "scripts/privacy-scan.mjs"
]);

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "node_modules" || entry.name === ".git") continue;
      files.push(...await walk(full));
    } else {
      files.push(full);
    }
  }
  return files;
}

const files = await walk(root);
const violations = [];

for (const file of files) {
  const relative = path.relative(root, file).replaceAll("\\", "/");
  if (allowedFiles.has(relative)) continue;
  if (!textExtensions.has(path.extname(file).toLowerCase())) continue;
  const info = await stat(file);
  if (info.size > 500_000) continue;
  const content = await readFile(file, "utf8");
  for (const pattern of blockedPatterns) {
    if (pattern.test(content)) {
      violations.push(`${relative}: ${pattern}`);
    }
  }
}

if (violations.length) {
  console.error("Privacy scan failed:");
  for (const item of violations) console.error(`- ${item}`);
  process.exit(1);
}

console.log(`Privacy scan passed across ${files.length} files.`);

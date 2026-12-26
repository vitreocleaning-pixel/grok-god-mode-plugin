import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];

function read(rel) {
  const file = path.join(root, rel);
  if (!existsSync(file)) {
    errors.push(`Fichier manquant : ${rel}`);
    return "";
  }
  return readFileSync(file, "utf8");
}

function parseJson(rel) {
  const text = read(rel);
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch (error) {
    errors.push(`JSON invalide : ${rel} (${error instanceof Error ? error.message : "erreur"})`);
    return null;
  }
}

function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, files);
    else files.push(full);
  }
  return files;
}

const cursorPlugin = parseJson(".cursor-plugin/plugin.json");
const grokPlugin = parseJson(".grok-plugin/plugin.json");

for (const [label, plugin] of [
  ["cursor", cursorPlugin],
  ["grok", grokPlugin],
]) {
  if (!plugin) continue;
  if (plugin.name !== "grok-god-mode") errors.push(`${label}: name incorrect`);
  if (plugin.version !== "1.0.0") errors.push(`${label}: version incorrecte`);
  if (plugin.license !== "MIT") errors.push(`${label}: licence incorrecte`);
}

const required = [
  "README.md",
  "LICENSE",
  "rules/grok-god-mode.mdc",
  "skills/grok-god-mode/SKILL.md",
  "skills/mission-sept-phases/SKILL.md",
  "skills/budget-zero/SKILL.md",
  "skills/statut-honnete/SKILL.md",
];

for (const rel of required) read(rel);

for (const skill of [
  "skills/grok-god-mode/SKILL.md",
  "skills/mission-sept-phases/SKILL.md",
  "skills/budget-zero/SKILL.md",
  "skills/statut-honnete/SKILL.md",
]) {
  const text = read(skill);
  if (text && (!text.includes("name:") || !text.includes("description:"))) {
    errors.push(`Frontmatter incomplet : ${skill}`);
  }
}

const secretPattern = new RegExp(
  ["ghp_", "gho_", "github_pat_", "BEGIN (RSA |OPENSSH )?PRIVATE KEY", "api[_-]?key\\s*[:=]\\s*\\S+"].join("|"),
  "i",
);
for (const file of walk(root)) {
  if (file.includes(`${path.sep}.git${path.sep}`)) continue;
  if (path.basename(file) === "validate-plugin.mjs") continue;
  const text = readFileSync(file, "utf8");
  if (secretPattern.test(text)) errors.push(`Secret possible : ${path.relative(root, file)}`);
}

if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log("OK plugin grok-god-mode 1.0.0");

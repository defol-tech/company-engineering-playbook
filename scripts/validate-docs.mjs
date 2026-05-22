import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const markdownFiles = [];
const errors = [];

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const fullPath = path.join(dir, entry);
    const relative = path.relative(root, fullPath);

    if (relative.startsWith(".git")) continue;
    if (relative === "node_modules") continue;

    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      walk(fullPath);
      continue;
    }

    if (fullPath.endsWith(".md")) {
      markdownFiles.push(fullPath);
    }
  }
}

function stripAnchorsAndQuery(link) {
  return link.split("#")[0].split("?")[0];
}

function isExternalOrSpecial(link) {
  return (
    /^[a-z][a-z0-9+.-]*:/i.test(link) ||
    link.startsWith("#") ||
    link.startsWith("mailto:") ||
    link.startsWith("tel:")
  );
}

function validateMarkdownFile(file) {
  const relativeFile = path.relative(root, file);
  const content = readFileSync(file, "utf8");

  if (content.trim().length === 0) {
    errors.push(`${relativeFile}: file is empty`);
    return;
  }

  if (!content.trimStart().startsWith("#")) {
    errors.push(`${relativeFile}: file should start with a Markdown heading`);
  }

  const links = content.matchAll(/\[[^\]]+\]\(([^)]+)\)/g);
  for (const match of links) {
    const rawLink = match[1].trim();
    const link = stripAnchorsAndQuery(rawLink);

    if (!link || isExternalOrSpecial(rawLink)) continue;

    const target = path.resolve(path.dirname(file), link);
    if (!existsSync(target)) {
      errors.push(`${relativeFile}: broken local link -> ${rawLink}`);
    }
  }
}

walk(root);

for (const file of markdownFiles) {
  validateMarkdownFile(file);
}

if (markdownFiles.length === 0) {
  errors.push("No Markdown files found");
}

if (errors.length > 0) {
  console.error("Documentation validation failed:");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log(`Documentation validation passed for ${markdownFiles.length} Markdown files.`);

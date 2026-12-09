import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const sharedRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const destDir = path.join(sharedRoot, "dist", "cliplab");
fs.mkdirSync(destDir, { recursive: true });
fs.copyFileSync(
  path.join(sharedRoot, "src", "cliplab", "LICENSE"),
  path.join(destDir, "LICENSE"),
);
fs.copyFileSync(
  path.join(sharedRoot, "src", "cliplab", "PROVENANCE.md"),
  path.join(destDir, "PROVENANCE.md"),
);


import { copyFile, mkdir, readdir } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const sourceFiles = (await readdir(root)).filter((name) => /\.jpe?g$/i.test(name));

if (sourceFiles.length === 0) {
  throw new Error("No root-level project JPEGs were found to copy.");
}

const destination = join(root, "public", "images");
await mkdir(destination, { recursive: true });

for (const filename of sourceFiles) {
  await copyFile(join(root, filename), join(destination, filename));
}

console.info(`Copied ${sourceFiles.length} project photographs into public/images.`);

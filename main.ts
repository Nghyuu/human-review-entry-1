import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
void here;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const review =
  "Ordered an apex predator, got a hairless ape that's scared of spiders, cries over onions, and sits down to put its socks on ★★☆☆☆\n";

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, review, "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // Permissions are best-effort; the file content is what matters.
}

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Gnocchi, butter, sage: fry 500g gnocchi in foaming brown butter 3min till crisp-bottomed, crisp 12 sage leaves in that fat — nutty, pillowy, a $30 bistro plate.";

const OUTPUT_FILE = "entry.txt";
const DEFAULT_OUTPUT_DIR = "/output";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR;
mkdirSync(outDir, { recursive: true });
const file = join(outDir, OUTPUT_FILE);
writeFileSync(file, entry + "\n", "utf8");
chmodSync(file, 0o644);

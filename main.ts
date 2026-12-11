import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Mushrooms, cream, thyme: cook the mushrooms dry for 8 minutes until they squeak and turn mahogany, then add cream — deep, woodsy, steakhouse-rich.";

const OUTPUT_FILE = "entry.txt";
const DEFAULT_OUTPUT_DIR = "/output";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? DEFAULT_OUTPUT_DIR;
mkdirSync(outDir, { recursive: true });
const file = join(outDir, OUTPUT_FILE);
writeFileSync(file, entry + "\n", "utf8");
chmodSync(file, 0o644);

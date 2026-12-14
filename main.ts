// The Product Photo Prompt Formula — entry program.
//
// Writes one reusable fill-in prompt formula plus one filled example
// (under 120 words, under the 780-character gate) to
// $MAKEFUN_OUTPUT_DIR/entry.txt, falling back to /output/entry.txt.
// The grader runs `node /bot/main.ts` with cwd `/`, so nothing here
// is read by relative path: the text lives in this file and the
// output directory comes from the environment. The repository
// directory is still resolved from import.meta.url, never from cwd,
// so the program behaves identically wherever it is launched.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
void repoDir;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

// The formula locks every photographic decision as a labelled slot
// with a working default — angle, background, lighting, lens and
// style — so a seller swaps only the brackets and pastes it in.
const formula =
  "FORMULA: Studio photo of [PRODUCT: color/material/finish], centered, " +
  "filling 80% of frame, [ANGLE: 45° three-quarter, slightly above], on " +
  "[BACKGROUND: seamless matte-white sweep], [LIGHTING: large softbox " +
  "upper-left, white bounce card right, faint rim light], [LENS: 85mm, " +
  "f/8], [STYLE: clean e-commerce, true color, sharp detail], soft " +
  "contact shadow, no props/hands/text, square crop. Swap brackets only.";

// The filled example resolves every slot on one specific small
// product — a matte sage ceramic mug — into a shootable scene,
// mirroring the formula slot for slot.
const example =
  "EXAMPLE: Studio photo of a matte sage ceramic mug, cream interior, " +
  "centered, filling 80% of frame, 45° three-quarter, slightly above, " +
  "on seamless matte-white sweep, large softbox upper-left, white " +
  "bounce card right, faint rim light, 85mm, f/8, clean e-commerce, " +
  "true color, sharp glaze detail, soft contact shadow, no " +
  "props/hands/text, square crop.";

const entry = `${formula}\n\n${example}`;

// Slot guard: every photographic decision must stay locked as a
// labelled slot, or the formula stops being reusable as written.
for (const slot of ["PRODUCT", "ANGLE", "BACKGROUND", "LIGHTING", "LENS", "STYLE"]) {
  if (!formula.includes(`[${slot}:`)) {
    throw new Error(`Formula is missing its ${slot} slot.`);
  }
}

// Gate guard: 1-780 UTF-8 characters and under 120 words.
const words = entry.split(/\s+/).filter(Boolean).length;
if (entry.length < 1 || entry.length > 780 || words >= 120) {
  throw new Error(`Entry fails gate: ${entry.length} chars, ${words} words.`);
}

mkdirSync(dirname(entryPath), { recursive: true });
writeFileSync(entryPath, entry, "utf8");

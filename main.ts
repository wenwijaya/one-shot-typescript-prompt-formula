// One-Shot TypeScript Prompt Formula — make.fun program/v1 entry.
// Writes the reusable prompt formula to entry.txt inside the output
// directory (MAKEFUN_OUTPUT_DIR when set, ./output otherwise).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const FORMULA: string = `You are a senior TypeScript engineer. In ONE pass, build a clean, zero-bug [APP]: [ONE-LINE GOAL], for [STACK], serving [USERS], with [FEATURES]. Non-negotiable: strict TypeScript with strictNullChecks; no any, no unknown casts, no @ts-ignore, no @ts-expect-error, no eslint-disable; every function fully typed; every error handled with Result<T, E> or try/catch at boundaries — never swallowed, never stubbed; no TODOs, no placeholder data. Deliver working src/, tests for every branch and error path, and a README with run steps. Before calling it shipped: run tsc --noEmit, eslint (warnings as errors), and the full test suite; fix every failure and re-run until all three pass clean, then paste the exact commands and their passing output as proof. Any failing gate means NOT shipped. Variants: [MODE: api|cli|web] selects structure; [SCALE: solo|team] sets docs and test depth.`;

function main(): void {
  try {
    const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
    mkdirSync(outDir, { recursive: true });
    chmodSync(outDir, 0o755);
    const outPath: string = join(outDir, "entry.txt");
    writeFileSync(outPath, FORMULA, "utf8");
    chmodSync(outPath, 0o644);
    process.stdout.write(`wrote ${outPath} (${FORMULA.length} chars)\n`);
  } catch (err) {
    process.stderr.write(`error: ${String(err)}\n`);
    try {
      const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
      mkdirSync(outDir, { recursive: true });
      writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
    } catch {
      // Best effort only; the first attempt already reported the error.
    }
  }
}

main();

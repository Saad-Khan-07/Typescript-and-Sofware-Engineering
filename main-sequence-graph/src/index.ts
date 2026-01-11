import path from "node:path";
import { analyze } from "./analyzer.ts";
import { drawMainSequence } from "./graph.ts";

async function main() {
  const SAMPLE_PATH = path.resolve("src/sample/src");

  const points = await analyze(SAMPLE_PATH);

  console.table(points.map(p => ({
    module: p.module,
    A: p.A.toFixed(2),
    I: p.I.toFixed(2),
    D: Math.abs(p.A + p.I - 1).toFixed(2)
  })));

  drawMainSequence(points);

  console.log("📊 Main Sequence graph saved as main-sequence.png");
}

main().catch(console.error);
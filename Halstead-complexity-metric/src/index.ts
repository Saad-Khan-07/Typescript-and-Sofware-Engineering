import path from "node:path";
import { calculateHalstead } from "./analyzer";

const SAMPLE_SRC = path.resolve("sample/src");

const result = calculateHalstead(SAMPLE_SRC);

console.log("\n📐 Halstead & Maintainability Metrics\n");
console.table({
  "Distinct Operators (n1)": result.n1,
  "Distinct Operands (n2)": result.n2,
  "Total Operators (N1)": result.N1,
  "Total Operands (N2)": result.N2,
  "Vocabulary (n)": result.vocabulary,
  "Length (N)": result.length,
  "Volume (V)": result.volume.toFixed(2),
  "Difficulty (D)": result.difficulty.toFixed(2),
  "Effort (E)": result.effort.toFixed(2),
  "Time (T seconds)": result.time.toFixed(2),
  "Estimated Bugs (B)": result.bugs.toFixed(4),

  // 🔹 Maintainability Index
  "MI (Classic, 0–171)": result.maintainabilityIndexClassic.toFixed(2),
  "iMI (Microsoft, 0–100)": result.maintainabilityIndexMicrosoft.toFixed(2)
});

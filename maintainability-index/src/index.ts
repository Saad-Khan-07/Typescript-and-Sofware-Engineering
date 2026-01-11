import path from "node:path";
import { analyzeMI } from "./analyzer";

const BAD = path.resolve("src/sample/src/badMI.ts");
const GOOD = path.resolve("src/sample/src/goodMI.ts");

console.log("\n📉 Bad Maintainability File\n");
console.table(analyzeMI(BAD));

console.log("\n📈 Good Maintainability File\n");
console.table(analyzeMI(GOOD));

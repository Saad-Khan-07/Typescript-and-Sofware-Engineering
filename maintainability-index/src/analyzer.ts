import { Project, SyntaxKind } from "ts-morph";
import path from "node:path";

export function analyzeMI(filePath: string) {
  const project = new Project({
    tsConfigFilePath: path.resolve("tsconfig.json")
  });

  const file = project.addSourceFileAtPath(filePath);

  let cc = 1;
  let loc = 0;

  file.forEachDescendant(node => {
    switch (node.getKind()) {
      case SyntaxKind.IfStatement:
      case SyntaxKind.ForStatement:
      case SyntaxKind.WhileStatement:
      case SyntaxKind.ForOfStatement:
      case SyntaxKind.CaseClause:
      case SyntaxKind.ConditionalExpression:
      case SyntaxKind.AmpersandAmpersandToken:
      case SyntaxKind.BarBarToken:
        cc++;
    }
  });

  loc = file.getFullText()
    .split("\n")
    .filter(l => l.trim().length > 0).length;

  // Very rough Halstead Volume approximation
  const operators = file.getDescendantsOfKind(SyntaxKind.BinaryExpression).length;
  const operands = file.getDescendantsOfKind(SyntaxKind.Identifier).length;
  const vocabulary = operators + operands;
  const length = operators + operands;
  const volume = length * Math.log2(vocabulary || 1);

  // Classic MI
  const miClassic =
    171 -
    5.2 * Math.log(volume || 1) -
    0.23 * cc -
    16.2 * Math.log(loc || 1);

  // Microsoft MI (iMI)
  const iMI = Math.max(0, (miClassic / 171) * 100);

  return {
    cc,
    loc,
    volume,
    miClassic,
    iMI
  };
}

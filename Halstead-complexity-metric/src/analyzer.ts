import { Project, SyntaxKind, Node } from "ts-morph";
import path from "node:path";

export interface HalsteadResult {
  n1: number; // distinct operators
  n2: number; // distinct operands
  N1: number; // total operators
  N2: number; // total operands
  vocabulary: number;
  length: number;
  volume: number;
  difficulty: number;
  effort: number;
  time: number;
  bugs: number;
}

function computeCyclomaticComplexity(project: Project): number {
  let cc = 1; // base path

  for (const file of project.getSourceFiles()) {
    file.forEachDescendant(node => {
      switch (node.getKind()) {
        case SyntaxKind.IfStatement:
        case SyntaxKind.ForStatement:
        case SyntaxKind.WhileStatement:
        case SyntaxKind.ForOfStatement:
        case SyntaxKind.ForInStatement:
        case SyntaxKind.CaseClause:
        case SyntaxKind.CatchClause:
        case SyntaxKind.ConditionalExpression:
        case SyntaxKind.AmpersandAmpersandToken:
        case SyntaxKind.BarBarToken:
          cc++;
          break;
      }
    });
  }

  return cc;
}

function computeLOC(project: Project): number {
  let loc = 0;

  for (const file of project.getSourceFiles()) {
    const lines = file.getFullText().split("\n");
    loc += lines.filter(line => line.trim().length > 0).length;
  }

  return loc;
}

export interface HalsteadResult {
  n1: number;
  n2: number;
  N1: number;
  N2: number;
  vocabulary: number;
  length: number;
  volume: number;
  difficulty: number;
  effort: number;
  time: number;
  bugs: number;

  cyclomaticComplexity: number;
  loc: number;
  maintainabilityIndexClassic: number;
  maintainabilityIndexMicrosoft: number;
}


const OPERATOR_KINDS = new Set<SyntaxKind>([
  SyntaxKind.IfKeyword,
  SyntaxKind.ForKeyword,
  SyntaxKind.WhileKeyword,
  SyntaxKind.ReturnKeyword,
  SyntaxKind.EqualsToken,
  SyntaxKind.PlusToken,
  SyntaxKind.MinusToken,
  SyntaxKind.AsteriskToken,
  SyntaxKind.SlashToken,
  SyntaxKind.GreaterThanToken,
  SyntaxKind.LessThanToken,
  SyntaxKind.AmpersandAmpersandToken,
  SyntaxKind.BarBarToken,
  SyntaxKind.CallExpression
]);

export function calculateHalstead(sampleSrcPath: string): HalsteadResult {
  const project = new Project({
    tsConfigFilePath: path.resolve("tsconfig.json")
  });

  project.addSourceFilesAtPaths(`${sampleSrcPath}/**/*.ts`);

  const operators = new Map<string, number>();
  const operands = new Map<string, number>();

  for (const file of project.getSourceFiles()) {
    file.forEachDescendant(node => {
      const kind = node.getKind();

      // 🔹 Operators
      if (OPERATOR_KINDS.has(kind)) {
        const key = SyntaxKind[kind];
        operators.set(key, (operators.get(key) ?? 0) + 1);
      }

      // 🔹 Operands
      if (
        Node.isIdentifier(node) ||
        Node.isNumericLiteral(node) ||
        Node.isStringLiteral(node)
      ) {
        const text = node.getText();
        operands.set(text, (operands.get(text) ?? 0) + 1);
      }
    });
  }

  const n1 = operators.size;
  const n2 = operands.size;

  const N1 = [...operators.values()].reduce((a, b) => a + b, 0);
  const N2 = [...operands.values()].reduce((a, b) => a + b, 0);

  const vocabulary = n1 + n2;
  const length = N1 + N2;
  const volume = length * Math.log2(vocabulary || 1);
  const difficulty = (n1 / 2) * (N2 / (n2 || 1));
  const effort = difficulty * volume;
  const time = effort / 18;
  const bugs = volume / 3000;

    const cyclomaticComplexity = computeCyclomaticComplexity(project);
  const loc = computeLOC(project);

  // Classic MI (0–171)
  const maintainabilityIndexClassic =
    171
    - 5.2 * Math.log(volume || 1)
    - 0.23 * cyclomaticComplexity
    - 16.2 * Math.log(loc || 1);

  // Microsoft MI (0–100)
  const maintainabilityIndexMicrosoft = Math.max(
    0,
    (maintainabilityIndexClassic / 171) * 100
  );


  return {
  n1,
  n2,
  N1,
  N2,
  vocabulary,
  length,
  volume,
  difficulty,
  effort,
  time,
  bugs,
  cyclomaticComplexity,
  loc,
  maintainabilityIndexClassic,
  maintainabilityIndexMicrosoft
};

}

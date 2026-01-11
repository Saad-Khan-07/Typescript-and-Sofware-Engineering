import { ClassDeclaration } from "ts-morph";

export function calculateDIT(cls: ClassDeclaration): number {
    let depth = 0;
    let current = cls.getExtends()?.getExpression()?.getType().getSymbol()?.getDeclarations()[0];

    while (current && current instanceof ClassDeclaration) {
        depth++;
        current = current.getExtends()?.getExpression()?.getType().getSymbol()?.getDeclarations()[0];
    }

    return depth;
}

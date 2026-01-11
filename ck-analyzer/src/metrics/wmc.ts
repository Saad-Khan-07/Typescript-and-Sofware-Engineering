import { ClassDeclaration } from "ts-morph";

export function calculateWMC(cls: ClassDeclaration): number {
    let wmc = 0;

    for (const method of cls.getMethods()) {
        const decisions =
            method.getDescendantsOfKind(233).length; // SyntaxKind.IfStatement
        wmc += decisions + 1;
    }

    return wmc;
}

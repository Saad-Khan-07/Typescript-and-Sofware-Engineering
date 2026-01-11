import { ClassDeclaration } from "ts-morph";

export function calculateNOC(
    cls: ClassDeclaration,
    allClasses: ClassDeclaration[]
): number {
    return allClasses.filter(c =>
        c.getExtends()?.getExpression().getText() === cls.getName()
    ).length;
}

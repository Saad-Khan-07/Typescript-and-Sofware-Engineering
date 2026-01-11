import { ClassDeclaration } from "ts-morph";

export function calculateRFC(cls: ClassDeclaration): number {
    const responses = new Set<string>();

    cls.getMethods().forEach(m => {
        responses.add(m.getName());
        m.getDescendants().forEach(d => {
            if ((d as any).getExpression) {
                responses.add(d.getText());
            }
        });
    });

    return responses.size;
}

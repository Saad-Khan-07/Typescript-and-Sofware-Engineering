import { ClassDeclaration } from "ts-morph";

export function calculateCBO(cls: ClassDeclaration): number {
    const types = new Set<string>();

    cls.getDescendants().forEach(d => {
        const type = (d as any).getType?.();
        if (type) {
            const symbol = type.getSymbol();
            if (symbol) types.add(symbol.getName());
        }
    });

    return types.size;
}
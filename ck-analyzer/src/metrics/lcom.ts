import { ClassDeclaration } from "ts-morph";

export function calculateLCOM(cls: ClassDeclaration): number {
    const methods = cls.getMethods();
    const fields = cls.getProperties().map(p => p.getName());

    let P = 0, Q = 0;

    for (let i = 0; i < methods.length; i++) {
        for (let j = i + 1; j < methods.length; j++) {
            const m1 = methods[i].getText();
            const m2 = methods[j].getText();

            const shared = fields.some(f =>
                m1.includes(f) && m2.includes(f)
            );

            shared ? Q++ : P++;
        }
    }

    return Math.max(0, P - Q);
}

import { ISequenceCalculator, IGraphNode } from "./Types";

export abstract class BaseCalculator implements ISequenceCalculator {
    protected version: string = "1.0.0";

    // Common logic: Shared by all calculators
    protected logCalculation(name: string) {
        console.log(`[MAI SYSTEM]: Running ${name} v${this.version}`);
    }

    // Abstract method: Forces children to define the specific MAI math
    abstract calculate(nodes: IGraphNode[]): number;
}
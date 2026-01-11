import { IGraphNode, ISequenceCalculator } from "./Types";

export class GraphVisualizer {
    constructor(private calculator: ISequenceCalculator) {}

    generateReport(nodes: IGraphNode[]) {
        const score = this.calculator.calculate(nodes);
        console.log("--- MAI Sequence Graph Report ---");
        console.log(`Total Nodes: ${nodes.length}`);
        console.log(`Maintainability Score: ${score.toFixed(2)}`);
        
        if (score < 1) {
            console.warn("Warning: High Interconnectivity (Potential Fragility Detected)");
        }
    }
}
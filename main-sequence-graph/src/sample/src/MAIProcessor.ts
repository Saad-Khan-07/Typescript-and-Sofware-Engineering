import { BaseCalculator } from "./BaseCalculator";
import { IGraphNode } from "./Types";

export class MAISequenceCalculator extends BaseCalculator {
    // Implementing the abstract method
    calculate(nodes: IGraphNode[]): number {
        this.logCalculation("Sequence Weight Analysis");
        
        // Simple MAI formula: (Sum of weights) / (Total Connections)
        const totalWeight = nodes.reduce((sum, node) => sum + node.weight, 0);
        const totalLinks = nodes.reduce((sum, node) => sum + node.getConnections().length, 0);

        return totalLinks === 0 ? totalWeight : totalWeight / totalLinks;
    }
}

export class NodeMetrics implements IGraphNode {
    constructor(
        public id: string, 
        public weight: number, 
        private connections: string[]
    ) {}

    getConnections(): string[] {
        return this.connections;
    }
}
// Interface for any object that can be part of the sequence graph
export interface IGraphNode {
    id: string;
    weight: number;
    getConnections(): string[];
}

// Interface for the calculation logic
export interface ISequenceCalculator {
    calculate(nodes: IGraphNode[]): number;
}

export interface IRandomInterface {
    calculate(nodes: IGraphNode[]): number;
}
import { Project } from "ts-morph";
import path from "node:path";

export type DependencyGraph = Map<string, Set<string>>;

export function analyzeDependencies(sampleSrcPath: string): DependencyGraph {
    const project = new Project({
        tsConfigFilePath: path.resolve(process.cwd(), "tsconfig.json")
    });

    project.addSourceFilesAtPaths(`${sampleSrcPath}/**/*.ts`);

    const graph: DependencyGraph = new Map();

    for (const sourceFile of project.getSourceFiles()) {
        const filePath = sourceFile.getFilePath();
        const imports = new Set<string>();

        sourceFile.getImportDeclarations().forEach(importDecl => {
            const moduleSpecifier = importDecl.getModuleSpecifierValue();
            imports.add(moduleSpecifier);
        });

        graph.set(filePath, imports);
    }

    return graph;
}

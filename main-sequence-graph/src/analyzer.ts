import { Project } from "ts-morph";
import madge from "madge";
import path from "node:path";

export interface MetricPoint {
  module: string;
  A: number;
  I: number;
}

export async function analyze(samplePath: string): Promise<MetricPoint[]> {
  const project = new Project({
    tsConfigFilePath: path.resolve("tsconfig.json")
  });

  project.addSourceFilesAtPaths(`${samplePath}/**/*.ts`);

  const abstractness: Record<string, number> = {};

  for (const file of project.getSourceFiles()) {
    let abstract = 0;
    let total = 0;

    file.getInterfaces().forEach(() => {
      abstract++;
      total++;
    });

    file.getClasses().forEach(cls => {
      total++;
      if (cls.isAbstract()) abstract++;
    });

    abstractness[file.getBaseName()] =
      total === 0 ? 0 : abstract / total;
  }

  const madgeResult = await madge(samplePath);
  const graph = madgeResult.obj();

  const afferent: Record<string, number> = {};
  Object.keys(graph).forEach(m => (afferent[m] = 0));

  for (const deps of Object.values(graph)) {
    deps.forEach(d => {
      afferent[d] = (afferent[d] ?? 0) + 1;
    });
  }

  return Object.keys(graph).map(module => {
    const Ce = graph[module].length;
    const Ca = afferent[module] ?? 0;
    const I = Ce + Ca === 0 ? 0 : Ce / (Ce + Ca);
    const A = abstractness[path.basename(module)] ?? 0;

    return { module, A, I };
  });
}

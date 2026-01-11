import madge from "madge";
import path from "node:path";

async function runGrapher() {
    const sampleSrcPath = path.resolve(process.cwd(), "src/sample/src");
    const outputPath = path.resolve(process.cwd(), "dependency-graph.svg");

    const result = await madge(sampleSrcPath, {
        tsConfig: path.resolve(process.cwd(), "tsconfig.json"),
        fileExtensions: ["ts"],
        includeNpm: false
    });

    // 🔹 Generate graph image
    await result.image(outputPath);

    console.log(`📈 Dependency graph generated at: ${outputPath}`);

    // 🔹 Optional: circular dependency detection
    const circular = result.circular();
    if (circular.length > 0) {
        console.log("⚠️ Circular Dependencies Detected:");
        console.log(circular);
    } else {
        console.log("✅ No circular dependencies detected");
    }
}

runGrapher().catch(console.error);

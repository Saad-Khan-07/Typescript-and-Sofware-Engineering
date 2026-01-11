import { Project } from "ts-morph";
import { calculateWMC } from "./metrics/wmc";
import { calculateDIT } from "./metrics/dit";
import { calculateNOC } from "./metrics/noc";
import { calculateLCOM } from "./metrics/lcom";
import { calculateCBO } from "./metrics/cbo";
import { calculateRFC } from "./metrics/rfc";

const project = new Project({
    tsConfigFilePath: "tsconfig.json"
});

project.addSourceFilesAtPaths("src/sample/**/*.ts");

const classes = project.getSourceFiles()
    .flatMap(f => f.getClasses());

for (const cls of classes) {
    const name = cls.getName()!;
    console.log(`\nClass: ${name}`);
    console.log("WMC:", calculateWMC(cls));
    console.log("DIT:", calculateDIT(cls));
    console.log("NOC:", calculateNOC(cls, classes));
    console.log("LCOM:", calculateLCOM(cls));
    console.log("CBO:", calculateCBO(cls));
    console.log("RFC:", calculateRFC(cls));
}

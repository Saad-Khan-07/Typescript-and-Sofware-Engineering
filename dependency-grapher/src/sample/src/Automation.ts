import { SmartLight } from "./Devices";
import { ConfigManager } from "./System";

export class SceneController {
    private securityMode: boolean = true;

    isSecurityModeActive(): boolean {
        return this.securityMode;
    }

    runNightScene(light: SmartLight) {
        console.log("Running Night Scene...");
        light.turnOn();
    }
}

export class EnergyOptimizer {
    constructor(private config: ConfigManager) {}

    optimize() {
        const threshold = this.config.getThreshold();
        console.log(`Optimizing energy based on ${threshold}W limit.`);
    }
}
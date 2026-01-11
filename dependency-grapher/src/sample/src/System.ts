import { SmartLock } from "./Devices";
import { EnergyOptimizer } from "./Automation";

export class Logger {
    log(message: string) {
        console.log(`[SYSTEM LOG]: ${message}`);
    }
}

export class ConfigManager {
    private maxWattage: number = 500;

    getThreshold(): number {
        return this.maxWattage;
    }

    // Circular dependency example: System initializing a device that uses Automation
    setupHome(lock: SmartLock, optimizer: EnergyOptimizer) {
        console.log("Initializing Home System...");
        lock.lock();
        optimizer.optimize();
    }
}
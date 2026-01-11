import { SmartLight } from "./Devices";
import { ConfigManager } from "./System";

export class CloudBridge {
    constructor(private config: ConfigManager) {}

    syncStatus() {
        const limit = this.config.getThreshold();
        console.log(`Syncing local state to Cloud... (Limit: ${limit}W)`);
    }
}

export class RemoteCommand {
    executeRemoteTurnOn(device: SmartLight) {
        console.log("Receiving remote signal via Networking...");
        device.turnOn();
    }
}
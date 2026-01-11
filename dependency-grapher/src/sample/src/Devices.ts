import { Logger } from "./System";
import { SceneController } from "./Automation";

export class SmartLight {
    constructor(public id: string, private logger: Logger) {}

    turnOn() {
        this.logger.log(`Light ${this.id} is now ON.`);
    }
}

export class SmartLock {
    constructor(public id: string, private scene: SceneController) {}

    lock() {
        console.log(`Locking ${this.id}...`);
        // Checks automation logic before locking
        if (this.scene.isSecurityModeActive()) {
            console.log("Security Mode Verified. Door Secured.");
        }
    }
}
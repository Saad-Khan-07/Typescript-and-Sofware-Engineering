import { Logger } from "./System";
import { SceneController } from "./Automation";

export class Resident {
    constructor(
        public name: string, 
        private logger: Logger, 
        private scenes: SceneController
    ) {}

    arriveHome() {
        this.logger.log(`${this.name} has arrived.`);
        // Residents trigger specific automation logic
        this.scenes.runNightScene; 
    }
}

export class AccessControl {
    private authorizedUsers: string[] = ["Admin", "Guest"];

    validate(user: Resident): boolean {
        return this.authorizedUsers.includes(user.name);
    }
}
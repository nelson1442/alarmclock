import type { AlarmAction } from "./AlarmAction";

export class WakeAction implements AlarmAction {
    constructor(
        private readonly sound: string,
    ) {}

    public async execute(): Promise<void> {
        console.log(`Playing alarm: ${this.sound}`);
    }
}
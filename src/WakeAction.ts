import type { AlarmAction } from "./AlarmAction";

export class WakeAction implements AlarmAction {
    constructor(private readonly sound: string) {}

    public execute(): void {
        console.log(`Playing alarm: ${this.sound}`);
    }
}

import type { AlarmAction } from "./AlarmAction";

export class WeatherAction implements AlarmAction {
    constructor(
        private readonly location: string
    ) {}

    public async execute(): Promise<void> {
        console.log(`Weather in ${this.location}`);
        console.log("Temperature: 24°C");
        console.log("Condition: Sunny");
    }
}
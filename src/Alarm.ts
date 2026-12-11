import type { AlarmAction } from "./AlarmAction";

export class Alarm {
    private hour: number;
    private minute: number;
    private enabled: boolean = true;
    private readonly actions: AlarmAction[] = [];
    private hasRun: boolean = false;

    constructor(
        public readonly id: string,
        hour: number,
        minute: number,
    ) {
        this.validateTime(hour, minute);
        this.hour = hour;
        this.minute = minute;
    }

    private validateTime(hour: number, minute: number): void {
        if (!Number.isInteger(hour) || hour < 0 || hour > 23) {
            throw new Error("Invalid hour");
        }

        if (!Number.isInteger(minute) || minute < 0 || minute > 59) {
            throw new Error("Invalid minute");
        }
    }

    public setTime(hour: number, minute: number): void {
        this.validateTime(hour, minute);
        this.hour = hour;
        this.minute = minute;
    }

    public getHour(): number {
        return this.hour;
    }

    public getMinute(): number {
        return this.minute;
    }

    public enable(): void {
        this.enabled = true;
    }

    public disable(): void {
        this.enabled = false;
    }

    public isEnabled(): boolean {
        return this.enabled;
    }

    public addAction(action: AlarmAction): void {
        this.actions.push(action);
    }

    public removeAction(index: number): void {
        if (!Number.isInteger(index) || index < 0 || index >= this.actions.length) {
            throw new Error("Invalid action index");
        }

        this.actions.splice(index, 1);
    }

    public getActions(): readonly AlarmAction[] {
        return [...this.actions];
    }

    public hasAlreadyRun(): boolean {
        return this.hasRun;
    }

    public markAsRun(): void {
        this.hasRun = true;
    }

    public resetRunStatus(): void {
        this.hasRun = false;
    }
}

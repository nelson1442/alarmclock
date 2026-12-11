import type { Alarm } from "./Alarm";
import type { AlarmRunner } from "./AlarmRunner";

export class AlarmManager {
    private readonly alarms = new Map<string, Alarm>();
    private timer: ReturnType<typeof setInterval> | undefined;

    constructor(private readonly runner: AlarmRunner) {}

    public add(alarm: Alarm): void {
        if (this.alarms.has(alarm.id)) {
            throw new Error("Alarm already exists");
        }

        this.alarms.set(alarm.id, alarm);
    }

    public remove(id: string): void {
        this.alarms.delete(id);
    }

    public get(id: string): Alarm | undefined {
        return this.alarms.get(id);
    }

    public getAll(): Alarm[] {
        return [...this.alarms.values()];
    }

    private checkAlarms(): void {
        const now = new Date();

        for (const alarm of this.alarms.values()) {
            const isDue = alarm.getHour() === now.getHours() && alarm.getMinute() === now.getMinutes();
        
            if (!isDue) {
                alarm.resetRunStatus();
                continue;
            }

            if (!alarm.isEnabled()) continue;
            if (alarm.hasAlreadyRun()) continue;
            
            alarm.markAsRun();
            this.runner.run(alarm)
        }
    }

    public start(): void {
        if (this.timer !== undefined) {
            return;
        }

        this.timer = setInterval(() => {
            this.checkAlarms();
        }, 1000)

        this.checkAlarms();
    }

    public stop(): void {
        clearInterval(this.timer);
        this.timer = undefined;
    }
}

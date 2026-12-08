import type { Alarm } from "./Alarm";

export class AlarmManager {
    private readonly alarms = new Map<string, Alarm>();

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
}

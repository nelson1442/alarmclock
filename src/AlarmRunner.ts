import type { Alarm } from "./Alarm";

export class AlarmRunner {
    public async run(alarm: Alarm): Promise<void> {
        if (!alarm.isEnabled()) {
            return;
        }

        for (const action of alarm.getActions()) {
            try {
                await action.execute();
            } catch (error) {
                console.error("Action failed:", error);
            }
        }
    }
}

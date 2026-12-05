import { Alarm } from "./Alarm";
import { AlarmManager } from "./AlarmManager";
import { AlarmRunner } from "./AlarmRunner";
import { WakeAction } from "./WakeAction";
import { WeatherAction } from "./WeatherAction";

async function main(): Promise<void> {
    const manager = new AlarmManager();
    const runner = new AlarmRunner();

    const alarm = new Alarm("alarm1", 7, 30);

    const wakeUp = new WakeAction("spongebob theme");
    const weather = new WeatherAction("Sydney");

    alarm.addAction(wakeUp);
    alarm.addAction(weather);

    manager.add(alarm);

    const selectedAlarm = manager.get("alarm1");

    if (selectedAlarm) {
        await runner.run(selectedAlarm);
    }
}

main().catch(console.error);
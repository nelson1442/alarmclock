import { Alarm } from "./Alarm";
import { AlarmManager } from "./AlarmManager";
import { AlarmRunner } from "./AlarmRunner";
import { WakeAction } from "./WakeAction";
import { WeatherAction } from "./WeatherAction";

async function main(): Promise<void> {
    const runner = new AlarmRunner();
    const manager = new AlarmManager(runner);

    const alarm = new Alarm("alarm1", 7, 30);

    const wakeUp = new WakeAction("spongebob theme");
    const weather = new WeatherAction("Sydney");

    alarm.addAction(wakeUp);
    alarm.addAction(weather);

    manager.add(alarm);
    manager.start();
}

main().catch(console.error);

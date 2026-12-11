import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { Alarm } from "../src/Alarm";
import { AlarmManager } from "../src/AlarmManager";
import { AlarmRunner } from "../src/AlarmRunner";

describe("Alarm scheduling", () => {
    let manager: AlarmManager;
    let runner: AlarmRunner;
    let alarm: Alarm;

    beforeEach(() => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date(2026, 11, 12, 7, 29, 58));

        runner = new AlarmRunner();
        manager = new AlarmManager(runner);
        alarm = new Alarm("1", 7, 30);

        vi.spyOn(runner, "run").mockResolvedValue(undefined);

        manager.add(alarm);
    });

    afterEach(() => {
        manager.stop();
        vi.useRealTimers();
        vi.restoreAllMocks();
    });

    it("triggers an alarm at the correct time", async () => {
        manager.start();

        await vi.advanceTimersByTimeAsync(2000);

        expect(runner.run).toHaveBeenCalledWith(alarm);
    });

    it("does not trigger an alarm early", async () => {
        manager.start();

        await vi.advanceTimersByTimeAsync(1000);

        expect(runner.run).not.toHaveBeenCalled();
    });

    it("does not trigger a disabled alarm", async () => {
        alarm.disable();
        manager.start();

        await vi.advanceTimersByTimeAsync(2000);

        expect(runner.run).not.toHaveBeenCalled();
    });

    it("prevents duplicate triggers", async () => {
        manager.start();

        await vi.advanceTimersByTimeAsync(10000);

        expect(runner.run).toHaveBeenCalledTimes(1);
    });

    it("resets the run flag after the scheduled minute", async () => {
        manager.start();

        await vi.advanceTimersByTimeAsync(2000);

        expect(alarm.hasAlreadyRun()).toBe(true);

        await vi.advanceTimersByTimeAsync(60000);

        expect(alarm.hasAlreadyRun()).toBe(false);
    });

    it("stops monitoring alarms", async () => {
        manager.start();
        manager.stop();

        await vi.advanceTimersByTimeAsync(2000);

        expect(runner.run).not.toHaveBeenCalled();
    });

    it("prevents multiple interval timers", () => {
        manager.start();
        manager.start();

        expect(vi.getTimerCount()).toBe(1);
    });

    it("does not trigger removed alarms", async () => {
        manager.start();
        manager.remove(alarm.id);

        await vi.advanceTimersByTimeAsync(2000);

        expect(runner.run).not.toHaveBeenCalled();
    });

    it("supports multiple alarms at the same time", async () => {
        const secondAlarm = new Alarm("2", 7, 30);

        manager.add(secondAlarm);
        manager.start();

        await vi.advanceTimersByTimeAsync(2000);

        expect(runner.run).toHaveBeenCalledTimes(2);
        expect(runner.run).toHaveBeenCalledWith(alarm);
        expect(runner.run).toHaveBeenCalledWith(secondAlarm);
    });
});

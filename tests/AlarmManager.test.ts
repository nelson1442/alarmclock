import { describe, it, expect, beforeEach } from "vitest";
import { Alarm } from "../src/Alarm";
import { AlarmManager } from "../src/AlarmManager";
import { AlarmRunner } from "../src/AlarmRunner";

describe("AlarmManager", () => {
    let manager: AlarmManager;
    let alarm: Alarm;
    let runner: AlarmRunner;

    beforeEach(() => {
        runner = new AlarmRunner();
        manager = new AlarmManager(runner);
        alarm = new Alarm("1", 7, 30);
    });

    it("initialises with no alarms", () => {
        expect(manager.getAll()).toHaveLength(0);
    });

    it("adds an alarm", () => {
        manager.add(alarm);

        expect(manager.getAll()).toContain(alarm);
    });

    it("retrieves an alarm by ID", () => {
        manager.add(alarm);

        expect(manager.get("1")).toBe(alarm);
    });

    it("removes an alarm", () => {
        manager.add(alarm);
        manager.remove("1");

        expect(manager.getAll()).toHaveLength(0);
        expect(manager.get("1")).toBeUndefined();
    });

    it("rejects duplicate alarm IDs", () => {
        manager.add(alarm);

        const duplicate = new Alarm("1", 8, 30);

        expect(() => manager.add(duplicate)).toThrow();
        expect(manager.get("1")).toBe(alarm);
    });

    it("supports multiple alarms", () => {
        const secondAlarm = new Alarm("2", 8, 30);

        manager.add(alarm);
        manager.add(secondAlarm);

        expect(manager.getAll()).toHaveLength(2);
        expect(manager.getAll()).toContain(alarm);
        expect(manager.getAll()).toContain(secondAlarm);
    });

    it("returns undefined for a nonexistent alarm", () => {
        expect(manager.get("999")).toBeUndefined();
    });

    it("handles removing a nonexistent alarm", () => {
        expect(() => manager.remove("999")).not.toThrow();
    });

    it("does not expose its internal collection", () => {
        manager.add(alarm);

        const alarms = manager.getAll();
        alarms.pop();

        expect(manager.getAll()).toHaveLength(1);
    });
});

import { describe, it, expect } from "vitest";
import { Alarm } from "../src/Alarm";

describe("Alarm", () => {
    it("initialises with the correct time", () => {
        const alarm = new Alarm("1", 7, 30);

        expect(alarm.getHour()).toBe(7);
        expect(alarm.getMinute()).toBe(30);
    });

    it("rejects invalid hours", () => {
        expect(() => new Alarm("1", 25, 30)).toThrow();
    });

    it("can be disabled", () => {
        const alarm = new Alarm("1", 7, 30);

        alarm.disable();

        expect(alarm.isEnabled()).toBe(false);
    });
});

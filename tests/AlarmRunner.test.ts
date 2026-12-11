import { describe, it, expect, vi, beforeEach } from "vitest";
import { Alarm } from "../src/Alarm";
import { AlarmRunner } from "../src/AlarmRunner";

describe("AlarmRunner", () => {
    let runner: AlarmRunner;
    let alarm: Alarm;

    beforeEach(() => {
        runner = new AlarmRunner();
        alarm = new Alarm("1", 7, 30);
    });

    it("executes a synchronous action", async () => {
        const action = {
            execute: vi.fn(),
        };

        alarm.addAction(action);

        await runner.run(alarm);

        expect(action.execute).toHaveBeenCalledTimes(1);
    });

    it("executes an asynchronous action", async () => {
        const action = {
            execute: vi.fn().mockResolvedValue(undefined),
        };

        alarm.addAction(action);

        await runner.run(alarm);

        expect(action.execute).toHaveBeenCalledTimes(1);
    });

    it("does not execute a disabled alarm", async () => {
        const action = {
            execute: vi.fn(),
        };

        alarm.addAction(action);
        alarm.disable();

        await runner.run(alarm);

        expect(action.execute).not.toHaveBeenCalled();
    });

    it("executes all actions in order", async () => {
        const order: string[] = [];

        alarm.addAction({
            execute: () => {
                order.push("wake");
            },
        });

        alarm.addAction({
            execute: () => {
                order.push("weather");
            },
        });

        await runner.run(alarm);

        expect(order).toEqual(["wake", "weather"]);
    });

    it("waits for asynchronous actions to finish", async () => {
        const order: string[] = [];

        alarm.addAction({
            execute: async () => {
                order.push("start");

                await Promise.resolve();

                order.push("finish");
            },
        });

        alarm.addAction({
            execute: () => {
                order.push("next");
            },
        });

        await runner.run(alarm);

        expect(order).toEqual(["start", "finish", "next"]);
    });

    it("handles an alarm with no actions", async () => {
        await expect(runner.run(alarm)).resolves.toBeUndefined();
    });

    it("continues after a synchronous action fails", async () => {
        const logger = vi.spyOn(console, "error").mockImplementation(() => {});

        const nextAction = {
            execute: vi.fn(),
        };

        alarm.addAction({
            execute: () => {
                throw new Error("Action failed");
            },
        });

        alarm.addAction(nextAction);

        try {
            await runner.run(alarm);

            expect(nextAction.execute).toHaveBeenCalledTimes(1);
            expect(logger).toHaveBeenCalledTimes(1);
        } finally {
            logger.mockRestore();
        }
    });

    it("continues after an asynchronous action fails", async () => {
        const logger = vi.spyOn(console, "error").mockImplementation(() => {});

        const failingAction = {
            execute: vi.fn().mockRejectedValue(new Error("Network failure")),
        };

        const nextAction = {
            execute: vi.fn(),
        };

        alarm.addAction(failingAction);
        alarm.addAction(nextAction);

        try {
            await runner.run(alarm);

            expect(nextAction.execute).toHaveBeenCalledTimes(1);
            expect(logger).toHaveBeenCalledTimes(1);
        } finally {
            logger.mockRestore();
        }
    });
});

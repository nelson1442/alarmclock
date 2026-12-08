export interface AlarmAction {
    execute(): void | Promise<void>;
}

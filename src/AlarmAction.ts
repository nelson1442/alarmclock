export interface AlarmAction {
    execute(): Promise<void>;
}
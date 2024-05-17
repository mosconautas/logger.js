import { Console } from "node:console";
import type { ILogger } from "./logger";

export class ConsoleLogger extends Console implements ILogger {
    public async log(message: any, ...args: any[]): Promise<void> {
        super.log(message, ...args);
    }

    public async debug(message: any, ...args: any[]): Promise<void> {
        super.debug(message, ...args);
    }

    public async warn(message: any, ...args: any[]): Promise<void> {
        super.warn(message, ...args);
    }

    public async info(message: any, ...args: any[]): Promise<void> {
        super.info(message, ...args);
    }

    public async error(stack: any, ...args: any[]): Promise<void> {
        super.error(stack, ...args);
    }
}

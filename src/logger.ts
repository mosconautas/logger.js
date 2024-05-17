export interface ILogger extends ILoggerLog, ILoggerDebug, ILoggerError, ILoggerInformation, ILoggerWarning {}

export interface ILoggerLog {
    log(message: any, ...args: any[]): Promise<void>;
}

export interface ILoggerDebug {
    debug(message: any, ...args: any[]): Promise<void>;
}

export interface ILoggerError {
    error(stack: any, ...args: any[]): Promise<void>;
}

export interface ILoggerInformation {
    info(stack: any, ...args: any[]): Promise<void>;
}

export interface ILoggerWarning {
    warn(message: any, ...args: any[]): Promise<void>;
}

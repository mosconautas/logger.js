import { JestMock } from "@mosconautas/test";
import type { ILoggerDebug, ILoggerError, ILoggerInformation, ILoggerLog, ILoggerWarning } from "../src";

export class LoggerLogMock extends JestMock implements ILoggerLog {
    public get log(): jest.Mock {
        return this.that;
    }
}

export class LoggerDebugMock extends JestMock implements ILoggerDebug {
    public get debug(): jest.Mock {
        return this.that;
    }
}

export class LoggerErrorMock extends JestMock implements ILoggerError {
    public get error(): jest.Mock {
        return this.that;
    }
}

export class LoggerInformationMock extends JestMock implements ILoggerInformation {
    public get info(): jest.Mock {
        return this.that;
    }
}

export class LoggerWarningMock extends JestMock implements ILoggerWarning {
    public get warn(): jest.Mock {
        return this.that;
    }
}

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const base_logger_1 = require("./base-logger");
class ErrorLoggerClass extends base_logger_1.BaseLogger {
    constructor(filename) {
        super(filename, 'error');
    }
    write(data) {
        this.logger.error(`[${new Date().toLocaleString()}]  ${JSON.stringify(data)}`);
    }
}
const ErrorLogger = new ErrorLoggerClass("error.log");
exports.default = ErrorLogger;

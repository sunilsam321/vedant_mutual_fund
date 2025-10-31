"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logSmsEmail = exports.cronJobError = exports.logApiError = exports.loggingOptions = exports.infoLog = exports.warningLog = exports.errorLog = void 0;
const safe_1 = __importDefault(require("colors/safe"));
const log4js_1 = __importDefault(require("log4js"));
const date = new Date();
const currentTime = date.toLocaleTimeString("en-US");
let logger = log4js_1.default.getLogger("zano_logs");
let severErrorLogger = log4js_1.default.getLogger("error_logs");
const errorLog = (err) => {
    logger.error(`[${currentTime}], ${err}`);
};
exports.errorLog = errorLog;
const warningLog = (warning) => {
    logger.warn(`[${currentTime}], ${warning}`);
};
exports.warningLog = warningLog;
const infoLog = (info) => {
    logger.info(`[${currentTime}], ${info}`);
};
exports.infoLog = infoLog;
exports.loggingOptions = {
    benchmark: true,
    logging: (logStr, execTime, options) => {
        if (!options) {
            options = execTime;
            execTime = undefined;
        }
        let col = null;
        switch (options.type) {
            case "SELECT":
                col = safe_1.default.blue;
                break;
            case "UPDATE":
                col = safe_1.default.yellow;
                break;
            case "INSERT":
                col = safe_1.default.green;
                break;
            default:
                col = safe_1.default.white;
                break;
        }
        if (execTime) {
            if (execTime >= 100) {
                col = safe_1.default.red;
                console.log(safe_1.default.magenta(`[${execTime} ms]`), col(logStr));
            }
            else {
                //console.log(colors.green(`[${execTime} ms]`), col(logStr));
            }
        }
    },
};
// for email and sms logs
const smsEmailFile = `./logs/smsEmailZano.log`;
log4js_1.default.configure({
    appenders: {
        console: { type: "console" },
        file: { type: "file", filename: smsEmailFile },
    },
    categories: {
        zano_smsemail_logs: { appenders: ["file"], level: "info" },
        default: { appenders: ["console"], level: "info" },
    },
});
let smsEmailLogger = log4js_1.default.getLogger("zano_smsemail_logs");
log4js_1.default.configure({
    appenders: {
        console: { type: "console" },
        file: { type: "file", filename: './logs/error-logs.log' },
    },
    categories: {
        error_logs: { appenders: ["file"], level: "info" },
        default: { appenders: ["console"], level: "info" },
    },
});
const logApiError = (err, info, type) => {
    if (type == 'err') {
        severErrorLogger.error(`[${currentTime}], Error: ${err} api is ${info}`);
    }
};
exports.logApiError = logApiError;
const cronJobError = (err, name) => {
    severErrorLogger.error(`[${currentTime}], Error: ${err} in cronjob ${name}`);
};
exports.cronJobError = cronJobError;
const logSmsEmail = (info, type) => {
    if (type == "err") {
        smsEmailLogger.error(`[${currentTime}], Error: ${info}`);
    }
    else {
        smsEmailLogger.info(`[${currentTime}], ${info}`);
    }
};
exports.logSmsEmail = logSmsEmail;

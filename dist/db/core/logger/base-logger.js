"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseLogger = void 0;
const winston_1 = require("winston");
const fs_helpers_util_1 = require("../utils/fs-helpers.util");
const winston_daily_rotate_file_1 = __importDefault(require("winston-daily-rotate-file"));
const { timestamp, prettyPrint, json } = winston_1.format;
class BaseLogger {
    constructor(filename, level) {
        this.createLogger(filename, level);
    }
    createLogger(filename, level = "error") {
        const transport = new winston_daily_rotate_file_1.default({
            filename: `${fs_helpers_util_1.ROOT_FOLDER}/logs/${filename}-%DATE%.log`,
            maxSize: '20m',
            maxFiles: '7d'
        });
        this.logger = (0, winston_1.createLogger)({
            level,
            format: winston_1.format.combine(json(), prettyPrint(), timestamp()),
            transports: [transport],
        });
    }
}
exports.BaseLogger = BaseLogger;

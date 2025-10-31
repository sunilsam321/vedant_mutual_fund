"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.initProsesConfig = void 0;
const proses_logger_1 = __importDefault(require("proses-logger"));
const proses_response_1 = require("proses-response");
const proses_jwt_1 = __importDefault(require("proses-jwt"));
const logging_service_1 = require("../services/logging-service");
const initProsesConfig = () => {
    proses_logger_1.default.init({ path: "./logs/info.log" });
    proses_response_1.responseHandler.registerLoggers({
        err: (err, info) => {
            if (err.name == 'SequelizeDatabaseError') {
                (0, logging_service_1.logApiError)(JSON.stringify(err), info, 'err');
            }
            else {
                let finalErr = formatErrorMessage(err, info);
                (0, logging_service_1.logApiError)(finalErr, info, 'err');
            }
        },
    });
    proses_response_1.responseHandler.registerDialect("mysql");
    proses_jwt_1.default.init({
        secret: "va*proses",
        expiry: "12h",
    });
    const formatErrorMessage = (rawError, apiinfo) => {
        let wholeErr = JSON.stringify(rawError.stack);
        let message = rawError.message;
        return `${message} at FilePath: ${wholeErr} `;
    };
};
exports.initProsesConfig = initProsesConfig;

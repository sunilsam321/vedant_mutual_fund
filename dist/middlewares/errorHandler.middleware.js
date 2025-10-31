"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const proses_response_1 = require("proses-response");
const error_logger_1 = __importDefault(require("../db/core/logger/error-logger"));
const errorHandler = (err, req, res, next) => {
    error_logger_1.default.write(err);
    console.log(res);
    (0, proses_response_1.serverError)(res, err);
};
exports.default = errorHandler;
// import { NextFunction, Request, Response } from "express";
// import { serverError } from "proses-response";
// import ErrorLogger from "../logger/error-logger";
// // eslint-disable-next-line max-params
// const errorHandler = (err: any, _: Request, res: Response, _next: NextFunction) => {
//     ErrorLogger.write(err);
//     // eslint-disable-next-line no-console
//     console.log(err);
//     serverError(res, err);
// }
// export default errorHandler

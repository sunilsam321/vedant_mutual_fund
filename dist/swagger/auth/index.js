"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const login_1 = __importDefault(require("./login"));
const forgotPassword_1 = __importDefault(require("./forgotPassword"));
const changePassword_1 = __importDefault(require("./changePassword"));
const registerUser_1 = __importDefault(require("./registerUser"));
const registerOTP_1 = __importDefault(require("./registerOTP"));
const loginOTP_1 = __importDefault(require("./loginOTP"));
const resendOTP_1 = __importDefault(require("./resendOTP"));
const auth = {
    paths: {
        '/user/register-user': {
            ...registerUser_1.default
        },
        '/user/register-otp/:id': {
            ...registerOTP_1.default
        },
        '/user/login-otp': {
            ...loginOTP_1.default
        },
        '/app-api/app-login': {
            ...login_1.default
        },
        "/user/resend-otp": {
            ...resendOTP_1.default
        },
        '/user/forgotPassword': {
            ...forgotPassword_1.default
        },
        '/user/changePassword': {
            ...changePassword_1.default
        }
    }
};
exports.default = auth;

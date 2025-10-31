"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateRandomOTP = exports.generateRandomPassword = exports.checkPassword = exports.hashPassword = void 0;
exports.generateRandomNumber = generateRandomNumber;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
//hash password
const hashPassword = (value) => {
    let salt = bcryptjs_1.default.genSaltSync(10);
    return bcryptjs_1.default.hashSync(value, salt);
};
exports.hashPassword = hashPassword;
//check password
const checkPassword = (pass, hash) => {
    return bcryptjs_1.default.compareSync(pass, hash);
};
exports.checkPassword = checkPassword;
//generate password
const generateRandomPassword = () => {
    var length = 8, charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789", retVal = "";
    for (var i = 0, n = charset.length; i < length; ++i) {
        retVal += charset.charAt(Math.floor(Math.random() * n));
    }
    return retVal;
};
exports.generateRandomPassword = generateRandomPassword;
//generate OTP
const generateRandomOTP = () => {
    var length = 6, charset = "1234567890", retVal = "";
    for (var i = 0, n = charset.length; i < length; ++i) {
        retVal += charset.charAt(Math.floor(Math.random() * n));
    }
    return retVal;
};
exports.generateRandomOTP = generateRandomOTP;
function generateRandomNumber() {
    return Math.floor(Math.random() * 1000000);
}

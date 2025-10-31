"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getUserTypeFromID = exports.calculateAge = exports.convertDateDdMmYyyy = exports.generatedReference = exports.isLessThanOneDayAway = exports.isWeekend = exports.dateFormat = exports.toFixedDataForReturn = exports.convertToCrores = exports.toFixedData = exports.getRoundOFValue = exports.getRoundValue = exports.formatDate = exports.sanitizePayload = exports.getCustomerLink = exports.getAdminLink = void 0;
const config_1 = __importDefault(require("../config/config"));
const environment_1 = __importDefault(require("../environment"));
const constant_1 = require("./constant");
const config = config_1.default[environment_1.default];
const getAdminLink = (url) => {
    return `${config.adminURL}/#/${url}`;
};
exports.getAdminLink = getAdminLink;
const getCustomerLink = (url) => {
    return `${config.reactUrl}/${url}`;
};
exports.getCustomerLink = getCustomerLink;
const sanitizePayload = (payload) => {
    if (Array.isArray(payload)) {
        return payload.map(exports.sanitizePayload);
    }
    if (payload !== null && typeof payload === 'object') {
        return Object.fromEntries(Object.entries(payload).map(([key, value]) => [key, (0, exports.sanitizePayload)(value)]));
    }
    return payload === '' ? null : payload;
};
exports.sanitizePayload = sanitizePayload;
const formatDate = (date, format = "") => {
    var d = new Date(date), month = "" + (d.getMonth() + 1), day = "" + d.getDate(), year = d.getFullYear();
    if (month.length < 2)
        month = "0" + month;
    if (day.length < 2)
        day = "0" + day;
    if (format == "m-d-y") {
        return [month, year, day].join("-");
    }
    else if (format == "d-m-y") {
        return [day, month, year].join("-");
    }
    else if (format == "d-m") {
        return [day, month].join("-");
    }
    else if (format == "d/m/y") {
        return [day, month, year].join("/");
    }
    else if (format == "y-d-m") {
        return [year, day, month].join("-");
    }
    else if (format == "y-m-d") {
        return [year, month, day].join("-");
    }
    else {
        return [year, month, day].join("-");
    }
};
exports.formatDate = formatDate;
const getRoundValue = (value, roundTo) => {
    var modValue = Math.round(value % roundTo);
    if (modValue == 0) {
        return value;
    }
    else {
        var result = (value - modValue) + roundTo;
        return result;
    }
};
exports.getRoundValue = getRoundValue;
const getRoundOFValue = (value, roundTo, divd) => {
    var modValue = Math.round(value % roundTo);
    if (modValue == 0) {
        return value;
    }
    else if (modValue >= divd) {
        return (value - modValue) + roundTo;
    }
    else {
        return (value - modValue);
    }
};
exports.getRoundOFValue = getRoundOFValue;
const toFixedData = (number) => {
    return number ? number?.toFixed(2) : 0;
};
exports.toFixedData = toFixedData;
const convertToCrores = (number) => {
    const crore = 10000000;
    const crores = number / crore;
    return crores?.toFixed(2);
};
exports.convertToCrores = convertToCrores;
const toFixedDataForReturn = (number) => {
    return number ? `${number?.toFixed(2)}%` : "--";
};
exports.toFixedDataForReturn = toFixedDataForReturn;
const dateFormat = (date) => {
    var currentDate = new Date(date);
    const day = String(currentDate.getDate()).padStart(2, '0');
    const month = String(currentDate.getMonth() + 1).padStart(2, '0'); // Months are 0-based
    const year = currentDate.getFullYear();
    return year + "-" + month + "-" + day;
};
exports.dateFormat = dateFormat;
const isWeekend = (dateString) => {
    const date = new Date(dateString); // Convert the input string to a Date object
    const day = date.getDay(); // Get the day of the week (0 = Sunday, 6 = Saturday)
    if (day == 0
        || day == 6) {
        return true;
    }
    else {
        return false;
    }
};
exports.isWeekend = isWeekend;
const isLessThanOneDayAway = (expiryDateString) => {
    const expiryDate = new Date(expiryDateString); // Convert string to Date object
    const now = new Date(); // Current date and time
    // Calculate the difference in milliseconds
    const differenceMs = expiryDate.getTime() - now.getTime();
    // Convert 1 day to milliseconds (24 hours * 60 minutes * 60 seconds * 1000 milliseconds)
    const oneDayInMs = 24 * 60 * 60 * 1000;
    // Check if the difference is greater than 0 (i.e., in the future)
    // AND less than one day
    return differenceMs > 0 && differenceMs < oneDayInMs;
};
exports.isLessThanOneDayAway = isLessThanOneDayAway;
//Added By rakesh sinha on dated 20-06-2025
const generatedReference = (prefix) => {
    const now = new Date();
    const dateStr = now.toISOString().slice(0, 10).replace(/-/g, '');
    const serialStr = String(1).padStart(4, '0');
    return `${prefix}${dateStr}${serialStr}`;
};
exports.generatedReference = generatedReference;
const convertDateDdMmYyyy = (data) => {
    const date = new Date(data);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Month is 0-indexed
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
};
exports.convertDateDdMmYyyy = convertDateDdMmYyyy;
const calculateAge = (birthDate) => {
    const currentDate = new Date();
    const birth = new Date(birthDate);
    let age = currentDate.getFullYear() - birth.getFullYear();
    const isBeforeBirthdayThisYear = currentDate.getMonth() < birth.getMonth() ||
        (currentDate.getMonth() === birth.getMonth() && currentDate.getDate() < birth.getDate());
    if (isBeforeBirthdayThisYear) {
        age--;
    }
    return age;
};
exports.calculateAge = calculateAge;
const getUserTypeFromID = (id) => {
    let ut = constant_1.USER_TYPE;
    let keys = Object.keys(ut);
    let result = null;
    for (let key of keys) {
        //@ts-ignore
        if (ut[key] == id) {
            result = key;
        }
    }
    return result;
};
exports.getUserTypeFromID = getUserTypeFromID;

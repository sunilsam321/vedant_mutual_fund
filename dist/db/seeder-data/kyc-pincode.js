"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedKYCPincode = void 0;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const rawdata = fs_1.default.readFileSync(path_1.default.resolve(__dirname, './KYCPincode.json'));
const kyc_pincode = JSON.parse(rawdata);
const seedKYCPincode = async (sequelize) => {
    return sequelize.getQueryInterface().bulkInsert("KYCPincode", kyc_pincode);
};
exports.seedKYCPincode = seedKYCPincode;

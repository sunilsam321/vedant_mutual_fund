"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const auth_1 = __importDefault(require("./auth"));
const basicInfo_1 = __importDefault(require("./basicInfo"));
const components_1 = __importDefault(require("./components"));
const other_1 = __importDefault(require("./other"));
const swaggerDocs = {
    ...basicInfo_1.default,
    ...components_1.default,
    paths: {
        ...auth_1.default.paths,
        //(only for admin user)
        ...other_1.default.paths
        // ...CustomerLogin.paths,
        // ...Customers.paths
    }
};
exports.default = swaggerDocs;

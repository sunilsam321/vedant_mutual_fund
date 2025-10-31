"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ROOT_FOLDER = void 0;
const config_1 = __importDefault(require("../../../config/config"));
const environment_1 = __importDefault(require("../../../environment"));
const config = config_1.default[environment_1.default];
// const currentPath = resolve(__dirname);
// export const ROOT_FOLDER = currentPath.split(config.publicPath)[0] + config.publicPath;
exports.ROOT_FOLDER = config.publicPath;

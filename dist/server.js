"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const control_db_1 = __importDefault(require("./db/core/control-db"));
const init_control_db_1 = require("./db/core/init-control-db");
const environment_1 = __importDefault(require("./environment"));
const http_1 = require("http");
const port = 9065;
let server = (0, http_1.createServer)(app_1.default);
async function run() {
    (0, init_control_db_1.initControlDB)(control_db_1.default);
    server.listen(port, () => {
        console.log(`Http '${environment_1.default}' server running on port no: ${port}`);
    });
}
run();

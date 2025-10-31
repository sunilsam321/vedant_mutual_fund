"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const proses_response_1 = require("proses-response");
const activitylogs_handler_1 = require("./activitylogs-handler");
const encryptResponse_service_1 = require("../../services/encryptResponse-service");
const router = express_1.default.Router();
//list-api
router.get("/getActivityLogsFilterWise", async (req, res) => {
    try {
        let allActivityLogs = await (0, activitylogs_handler_1.getActivityLogsFilterWise)(req.query);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, allActivityLogs, "Get all ActivityLogss");
        // sendEncryptedResponse(res,  allActivityLogs, "Get all ActivityLogss");
    }
    catch (error) {
        (0, proses_response_1.serverError)(res, error);
    }
});
module.exports = router;

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const proses_jwt_1 = __importDefault(require("proses-jwt"));
const proses_response_1 = require("proses-response");
const error_logger_1 = __importDefault(require("../../db/core/logger/error-logger"));
const encryptResponse_service_1 = require("../../services/encryptResponse-service");
let { tokenMiddleWare } = proses_jwt_1.default;
const arn_handler_1 = require("./arn-handler");
const router = express_1.default.Router();
router.get("/getAllARNList", tokenMiddleWare, async (req, res) => {
    try {
        let allData = await (0, arn_handler_1.getAllARNList)(req.query);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, allData, "Got all ARN List");
    }
    catch (error) {
        error_logger_1.default.write({ type: "getAllARNList error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/addARNData", tokenMiddleWare, async (req, res) => {
    try {
        const nameData = await (0, arn_handler_1.checkARNData)(req.body);
        if (nameData) {
            throw (0, proses_response_1.alreadyExist)(res, "This ARN already exists");
        }
        let addData = await (0, arn_handler_1.addARNData)(req.body);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, addData, "Data Added successfully");
    }
    catch (error) {
        error_logger_1.default.write({ type: "addARNData error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.put("/updateARNData/:id", tokenMiddleWare, async (req, res) => {
    try {
        const nameData = await (0, arn_handler_1.checkARNData)(req.body, req.params);
        if (nameData) {
            throw (0, proses_response_1.alreadyExist)(res, "This ARN already exists");
        }
        let updateData = await (0, arn_handler_1.updateARNData)(req.body, req.params);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, updateData, "Data Updated successfully");
    }
    catch (error) {
        error_logger_1.default.write({ type: "updateARNData error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.delete("/deleteARNData/:id", tokenMiddleWare, async (req, res) => {
    try {
        let deleteData = await (0, arn_handler_1.deleteARNData)(req.params);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, deleteData, "Data Deleted successfully");
    }
    catch (error) {
        error_logger_1.default.write({ type: "deleteARNData error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
module.exports = router;

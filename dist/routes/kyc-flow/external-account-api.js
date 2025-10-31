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
const external_account_handler_1 = require("./external-account-handler");
const router = express_1.default.Router();
router.get("/getAllExternalAccountList", tokenMiddleWare, async (req, res) => {
    try {
        let allData = await (0, external_account_handler_1.getAllExternalAccountList)(req.query);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, allData, "Got all External Account List");
    }
    catch (error) {
        error_logger_1.default.write({ type: "getAllExternalAccountList error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/addExternalAccount", tokenMiddleWare, async (req, res) => {
    try {
        const nameData = await (0, external_account_handler_1.checkAccountData)(req.body);
        if (nameData) {
            throw (0, proses_response_1.alreadyExist)(res, "This Data already exists");
        }
        let addData = await (0, external_account_handler_1.addExternalAccount)(req.body);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, addData, "Data Added successfully");
    }
    catch (error) {
        error_logger_1.default.write({ type: "addExternalAccount error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.put("/updateExternalAccount/:id", tokenMiddleWare, async (req, res) => {
    try {
        const nameData = await (0, external_account_handler_1.checkAccountData)(req.body, req.params);
        if (nameData) {
            throw (0, proses_response_1.alreadyExist)(res, "This Data already exists");
        }
        let updateData = await (0, external_account_handler_1.updateExternalAccount)(req.body, req.params);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, updateData, "Data Updated successfully");
    }
    catch (error) {
        error_logger_1.default.write({ type: "updateExternalAccount error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
module.exports = router;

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
const wo_kyc_fund_explore_handler_1 = require("./wo-kyc-fund-explore-handler");
const router = express_1.default.Router();
router.get("/get-scheme-by-wo-kyc", tokenMiddleWare, async (req, res) => {
    try {
        let data = await (0, wo_kyc_fund_explore_handler_1.getSchemeDataByWithoutKYC)();
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, data, "get data successfully");
    }
    catch (error) {
        error_logger_1.default.write({ type: "get-scheme-by-id error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
module.exports = router;

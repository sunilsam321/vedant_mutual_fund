"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const proses_response_1 = require("proses-response");
const error_logger_1 = __importDefault(require("../../db/core/logger/error-logger"));
const encryptResponse_service_1 = require("../../services/encryptResponse-service");
const address_type_handler_1 = require("./address_type_handler");
const router = express_1.default.Router();
//Get all data
router.get("/getAllAddressType", async (req, res) => {
    try {
        let address = await (0, address_type_handler_1.getAllAddressType)();
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, address, "Get Data successfully");
    }
    catch (error) {
        error_logger_1.default.write({ type: "getAllAddressType error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
module.exports = router;

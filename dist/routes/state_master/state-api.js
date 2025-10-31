"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const proses_response_1 = require("proses-response");
const error_logger_1 = __importDefault(require("../../db/core/logger/error-logger"));
const encryptResponse_service_1 = require("../../services/encryptResponse-service");
const state_handler_1 = require("./state-handler");
const router = express_1.default.Router();
//Get all countries for dropdown
router.get("/getAllStateByCountry/:id", async (req, res) => {
    try {
        let country = await (0, state_handler_1.getAllStateByCountry)(req.params);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, country, "Get Data successfully");
    }
    catch (error) {
        error_logger_1.default.write({ type: "getAllStateByCountry error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
module.exports = router;

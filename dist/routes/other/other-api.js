"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const proses_response_1 = require("proses-response");
const error_logger_1 = __importDefault(require("../../db/core/logger/error-logger"));
const encryptDecrypt_service_1 = require("../../services/encryptDecrypt-service");
const router = express_1.default.Router();
router.post("/convertData", async (req, res) => {
    try {
        let data = (0, encryptDecrypt_service_1.decryptData)(req.body.data);
        res.status(200).send(data);
    }
    catch (error) {
        error_logger_1.default.write({ type: "convertData", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
module.exports = router;

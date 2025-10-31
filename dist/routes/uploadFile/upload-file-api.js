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
const multer_1 = require("../../services/multer");
let { tokenMiddleWare } = proses_jwt_1.default;
const router = express_1.default.Router();
const config_1 = __importDefault(require("../../config/config"));
const environment_1 = __importDefault(require("../../environment"));
const config = config_1.default[environment_1.default];
router.post("/uploadImages", tokenMiddleWare, multer_1.ImageUploder.single('FILE'), async (req, res) => {
    try {
        console.log(req.body, req.file, req.files);
        const url = `${config.ApiUrl}/static/${req.body.folder}/${req.file.filename}`;
        const fileName = `${req.file.filename}`;
        let data = {
            secure_url: url, fileName: fileName
        };
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, data, "Upload file Successfully!");
    }
    catch (error) {
        error_logger_1.default.write({ type: "upload file error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
module.exports = router;

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const proses_response_1 = require("proses-response");
const config_1 = __importDefault(require("../../config/config"));
const environment_1 = __importDefault(require("../../environment"));
const encryptResponse_service_1 = require("../../services/encryptResponse-service");
const pdf_service_1 = require("../../services/pdf-service");
const menu_model_1 = require("./menu-model");
const config = config_1.default[environment_1.default];
const router = express_1.default.Router();
router.post("/", async (req, res) => {
    try {
        await menu_model_1.Menu.bulkCreate(req.body);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, null, "menu added");
    }
    catch (error) {
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get("/", async (req, res) => {
    try {
        let menu = await menu_model_1.Menu.findAll({ attributes: ["id", "title", "link"] });
        // success(res, menu, "all menu");
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, menu, "all menu");
    }
    catch (error) {
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get("/create-pdf", async (req, res) => {
    try {
        const pdfArgs = {
            template: "./src/template/newPdf2.html",
            fileName: "newPdf.pdf",
            uploadRoute: `${config.publicPath}/pdf`,
            data: {
                baseUrl: config.ApiUrl,
                logo: "/static/pdf/img/fitzy.png",
                body: "/static/pdf/img/body.png",
                heightChart: "/static/pdf/img/heightForAgeGraph.jpg",
                bmiChart: "/static/pdf/img/BMIforAgeGraph.jpg",
                fitzyIcon: "/static/pdf/img/fitzyIcon.png",
                bowlIcon: "/static/pdf/img/bowl.png",
                spoonIcon: "/static/pdf/img/spoon.png",
                glassIcon: "/static/pdf/img/glass.png",
            },
        };
        const result = await (0, pdf_service_1.printPDF)(pdfArgs);
        // success(res, result, "Get all ExamApplication");
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, result, "Get all ExamApplication");
    }
    catch (error) {
        (0, proses_response_1.serverError)(res, error);
    }
});
module.exports = router;

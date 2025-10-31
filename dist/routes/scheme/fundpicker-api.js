"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const proses_jwt_1 = __importDefault(require("proses-jwt"));
let { tokenMiddleWare, generateToken } = proses_jwt_1.default;
const proses_response_1 = require("proses-response");
const fundpicker_handler_1 = require("./fundpicker-handler");
const encryptResponse_service_1 = require("../../services/encryptResponse-service");
const error_logger_1 = __importDefault(require("../../db/core/logger/error-logger"));
const config_1 = __importDefault(require("../../config/config"));
const environment_1 = __importDefault(require("../../environment"));
const pdf_service_1 = require("../../services/pdf-service");
const fs_1 = require("fs");
const helper_1 = require("../../utils/helper");
const config = config_1.default[environment_1.default];
const router = express_1.default.Router();
router.get("/getFundPickerData", tokenMiddleWare, async (req, res) => {
    try {
        console.log(req.query, "req.queryreq.query");
        let gf = await (0, fundpicker_handler_1.getFundPickerData)(req.query);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, gf, "get data successfully");
    }
    catch (error) {
        console.log(error, "errorrrrrrrrrrrr");
        error_logger_1.default.write({ type: "getFundPickerData error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get("/get-category-with-subCategory", tokenMiddleWare, async (req, res) => {
    try {
        let gcws = await (0, fundpicker_handler_1.getCategoryWithSubCategory)(req.query);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, gcws, "get data successfully");
    }
    catch (error) {
        error_logger_1.default.write({ type: "get-category-with-subCategory error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get("/get-nature-list", tokenMiddleWare, async (req, res) => {
    try {
        let gN = await (0, fundpicker_handler_1.getNatureList)(req.query);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, gN, "get data successfully");
    }
    catch (error) {
        error_logger_1.default.write({ type: "get-nature-list error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get("/get-AMC", tokenMiddleWare, async (req, res) => {
    try {
        let gAMC = await (0, fundpicker_handler_1.getAMC)(req.query);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, gAMC, "get data successfully");
    }
    catch (error) {
        console.log(error);
        error_logger_1.default.write({ type: "get-AMC", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/get-FundPicker-schemes-pdf-export", tokenMiddleWare, async (req, res) => {
    try {
        for (let data of req.body.exportData) {
            data.net_expense_ratio = (0, helper_1.toFixedData)(data.net_expense_ratio);
            data.inception_date = data.inception_date
                ? (() => {
                    const d = new Date(data.inception_date);
                    const day = String(d.getDate()).padStart(2, "0");
                    const month = String(d.getMonth() + 1).padStart(2, "0");
                    const year = d.getFullYear();
                    return `${day}/${month}/${year}`;
                })()
                : "--";
            const perf = data.SchemePerformances?.[0];
            perf.Nav = (0, helper_1.toFixedData)(perf.Nav);
            perf.AUM = (0, helper_1.convertToCrores)(perf.AUM);
            perf.Return1d = (0, helper_1.toFixedDataForReturn)(perf.Return1d);
            perf.Return1w = (0, helper_1.toFixedDataForReturn)(perf.Return1w);
            perf.Return1mth = (0, helper_1.toFixedDataForReturn)(perf.Return1mth);
            perf.Return3mth = (0, helper_1.toFixedDataForReturn)(perf.Return3mth);
            perf.Return6mth = (0, helper_1.toFixedDataForReturn)(perf.Return6mth);
            perf.Return1yr = (0, helper_1.toFixedDataForReturn)(perf.Return1yr);
            perf.Returns2yr = (0, helper_1.toFixedDataForReturn)(perf.Returns2yr);
            perf.Returns3yr = (0, helper_1.toFixedDataForReturn)(perf.Returns3yr);
            perf.Returns5yr = (0, helper_1.toFixedDataForReturn)(perf.Returns5yr);
            perf.Returns7yr = (0, helper_1.toFixedDataForReturn)(perf.Returns7yr);
            perf.Returns10yr = (0, helper_1.toFixedDataForReturn)(perf.Returns10yr);
            perf.ReturnSinceIncep = (0, helper_1.toFixedDataForReturn)(perf.ReturnSinceIncep);
        }
        const pdfPayload = {
            columnData: req.body.exportData,
            visibleColumns: req.body.visibleColumns,
            visibleColumnsCount: req.body.visibleColumnsCount
        };
        const pdfargs = {
            template: `${config.templatePath}/Fund.html`,
            fileName: "Fund.pdf",
            data: pdfPayload,
            uploadRoute: `${config.publicPath}/Fundpdf/`,
        };
        const pdf = await (0, pdf_service_1.printPDF)(pdfargs);
        let filePath = `${pdfargs.uploadRoute}/${pdfargs.fileName}`;
        setTimeout(() => {
            (0, fs_1.unlink)(`${filePath}`, (err) => { });
        }, 1000);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, pdf, "PDF Generate successfully");
    }
    catch (error) {
        console.log(error);
        error_logger_1.default.write({ type: "get-FundPicker-schemes-pdf-export", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/get-FundPicker-schemes-xlsx-export", tokenMiddleWare, async (req, res) => {
    try {
        let uploadRoute = `${config.publicPath}/FundXLSX/`;
        let fileName = `Funds.xlsx`;
        let geXls = await (0, pdf_service_1.generateExcel)(req, res, uploadRoute, fileName);
        // const pdf = await printPDF(pdfargs);
        let filePath = `${uploadRoute}/${fileName}`;
        setTimeout(() => {
            (0, fs_1.unlink)(`${filePath}`, (err) => { });
        }, 1000);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, geXls, "PDF Generate successfully");
    }
    catch (error) {
        console.log(error);
        error_logger_1.default.write({ type: "get-FundPicker-schemes-pdf-export", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/admin-filter-for-invester", tokenMiddleWare, async (req, res) => {
    try {
        let findData = await (0, fundpicker_handler_1.findAdminFilterForInvester)();
        findData = JSON.parse(JSON.stringify(findData));
        let data;
        if (findData) {
            data = await (0, fundpicker_handler_1.updateAdminFilterForInvester)(req.body, findData.id);
        }
        else {
            data = await (0, fundpicker_handler_1.createAdminFilterForInvester)(req.body);
        }
        console.log(data, "datadata");
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, data, "Add data successfully");
    }
    catch (error) {
        console.log(error, "error");
        error_logger_1.default.write({ type: "admin-filter-for-invester error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
module.exports = router;

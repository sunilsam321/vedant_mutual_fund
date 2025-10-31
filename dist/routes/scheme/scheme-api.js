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
const scheme_handler_1 = require("./scheme-handler");
const date_fns_1 = require("date-fns");
const helper_1 = require("../../utils/helper");
const router = express_1.default.Router();
//find by id
router.get("/get-allscheme-category", tokenMiddleWare, async (req, res) => {
    try {
        let data = await (0, scheme_handler_1.getAllSchemeCategory)();
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, data, "get data");
    }
    catch (error) {
        error_logger_1.default.write({ type: "get-allscheme-category error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//find by id
router.get("/get-allscheme-subcategory/:id", tokenMiddleWare, async (req, res) => {
    try {
        let data = await (0, scheme_handler_1.getAllSchemeSubCategorybyId)(req.params);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, data, "get data");
    }
    catch (error) {
        error_logger_1.default.write({ type: "get-allscheme-subcategory error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get("/get-scheme-by-id/:id", tokenMiddleWare, async (req, res) => {
    try {
        let data = await (0, scheme_handler_1.getSchemeDataById)(req.params.id);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, data, "get data successfully");
    }
    catch (error) {
        error_logger_1.default.write({ type: "get-scheme-by-id error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//
router.post("/get-scheme-by-ISIN", tokenMiddleWare, async (req, res) => {
    try {
        let data = await (0, scheme_handler_1.getAllSchemeByISIN)(req.body);
        data = JSON.parse(JSON.stringify(data));
        let findAMCData = await (0, scheme_handler_1.getAllSchemeByAMCId)(data);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, findAMCData, "get data");
    }
    catch (error) {
        error_logger_1.default.write({ type: "get-scheme-by-ISIN error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/get-scheme-nav-graph-detail", tokenMiddleWare, async (req, res) => {
    try {
        let id = req.body.id;
        let schemeType = req.body.scheme_type;
        let schemeName = req.body.schemeName;
        let schemeData;
        let inception_date;
        let passObj;
        if (req?.body?.tab == 'sinceInception') {
            passObj = {
                scheme_id: id,
                schemeName: schemeName,
                schemeType: schemeType,
            };
        }
        else {
            passObj = {
                scheme_id: id,
                schemeName: schemeName,
                schemeType: schemeType,
                fromDate: (0, date_fns_1.format)((0, date_fns_1.parse)(req.body.fromDate, 'yyyy-M-d', new Date()), 'yyyy-MM-dd'),
                toDate: (0, date_fns_1.format)((0, date_fns_1.parse)(req.body.toDate, 'yyyy-M-d', new Date()), 'yyyy-MM-dd'),
            };
        }
        // if (req?.body?.tab == 'inception_date') {
        //     let getScheme: any = getSchemeHistoricalNavInceptionDateData(passObj);
        //     getScheme = JSON.parse(JSON.stringify(getScheme));
        //     console.log(getScheme, "getScheme")
        //     passObj.fromDate = getScheme.inception_date
        // }
        if (req?.body?.tab == 'sinceInception') {
            let getMax = await (0, scheme_handler_1.getSchemeSinceInceptionData)(passObj);
            getMax = JSON.parse(JSON.stringify(getMax));
            passObj.inception_date = getMax.inception_date;
            schemeData = await (0, scheme_handler_1.getSchemeHistoricalInceptiionData)(passObj);
            inception_date = getMax.inception_date;
        }
        else {
            schemeData = await (0, scheme_handler_1.getSchemeHistoricalNavData)(passObj);
            inception_date = req.body.fromDate;
        }
        let findMinMax = [];
        let schemeArray = [];
        let nav;
        let navpercentage;
        if (schemeData && schemeData.length > 0) {
            let getinitial = 10000 / schemeData[0].Value;
            for (let i = 0; i < schemeData.length; i++) {
                if (schemeData[i].Value) {
                    schemeArray.push([(0, helper_1.dateFormat)(schemeData[i].Value_Date), schemeData[i].Value * getinitial]);
                    findMinMax.push(schemeData[i].Value * getinitial);
                    if (i == (schemeData.length - 1)) {
                        nav = schemeData[schemeData.length - 1].Value * getinitial;
                        navpercentage = ((nav - 10000) / (10000)) * 100;
                    }
                }
            }
        }
        let getMinValue = findMinMax ? Math.min(...findMinMax) : 0;
        let getMaxValue = findMinMax ? Math.max(...findMinMax) : 0;
        let minFromDate = schemeData.length > 0 ? schemeArray[0][0] : '-';
        let maxToDate = schemeData.length > 0 ? schemeArray[schemeArray.length - 1][0] : '-';
        // let getMinSchemeValue = Math.min(...findschemeMinMax)
        // let getMaxSchemeValue = Math.max(...findschemeMinMax)
        let finalObj = { schemeArray, getMinValue, getMaxValue, minFromDate, maxToDate, nav, navpercentage, inception_date: inception_date };
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, finalObj, "graph data");
    }
    catch (error) {
        error_logger_1.default.write({ type: "get-scheme-benchmark-graph-detail", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/get-scheme-keyparameter-data", tokenMiddleWare, async (req, res) => {
    try {
        let body = req.body;
        let findPERatio = await (0, scheme_handler_1.findPERatioData)(body);
        let findPBRatio = await (0, scheme_handler_1.findPBRatioData)(body);
        let findAnnualReportTurnoveRatio = await (0, scheme_handler_1.findAnnualReportTurnoveRatioData)(body);
        let data = { findPERatio, findPBRatio, findAnnualReportTurnoveRatio };
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, data, "get data");
    }
    catch (error) {
        error_logger_1.default.write({ type: "get-scheme-keyparameter-data error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/get-related-scheme-data", tokenMiddleWare, async (req, res) => {
    try {
        let body = req.body;
        let findData = await (0, scheme_handler_1.findRelatedSchemeData)(body);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, findData, "get data");
    }
    catch (error) {
        error_logger_1.default.write({ type: "get-related-scheme-data error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/get-performance-scheme-data", tokenMiddleWare, async (req, res) => {
    try {
        let body = req.body;
        let findReturnAVGData = await (0, scheme_handler_1.findReturnAVGSchemeData)(body);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, findReturnAVGData, "get data");
    }
    catch (error) {
        error_logger_1.default.write({ type: "get-performance-scheme-data error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/get-fundmanager-data", tokenMiddleWare, async (req, res) => {
    try {
        let body = req.body;
        let findFundManagerData = await (0, scheme_handler_1.getFundManagerDataBySchemeId)(body);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, findFundManagerData, "get data");
    }
    catch (error) {
        error_logger_1.default.write({ type: "get-fundmanager-data error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/get-fundmanager-data-byId", tokenMiddleWare, async (req, res) => {
    try {
        let body = req.body;
        let findFundManagerData = await (0, scheme_handler_1.getFundManagerDataById)(body);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, findFundManagerData, "get data");
    }
    catch (error) {
        error_logger_1.default.write({ type: "get-fundmanager-data-byId error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/get-schemeData-bymanager", tokenMiddleWare, async (req, res) => {
    try {
        let body = req.body;
        let findFundManagerData = await (0, scheme_handler_1.getSchemeDataByManager)(body);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, findFundManagerData, "get data");
    }
    catch (error) {
        error_logger_1.default.write({ type: "get-schemeData-bymanager error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/get-holdingData", tokenMiddleWare, async (req, res) => {
    try {
        const currentDate = new Date();
        // Calculate the first day of the previous month (June 1st)
        // const startOfPreviousMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() - 3, 2);
        // Get the current date
        // const now = new Date();
        // Subtract 1 month
        // const previousMonth = subMonths(now, 1);
        // Get the last day of the previous month
        // const endOfLastMonth = endOfMonth(previousMonth);
        const endOfLastMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0, 23, 59, 59, 999);
        let body = {
            ...req.body,
            // startOfPreviousMonth: startOfPreviousMonth,
            endOfPreviousMonth: endOfLastMonth
        };
        let summaryData = await (0, scheme_handler_1.findSchemeHoldingData)(body);
        let holdingTypeWiseData = {};
        summaryData.forEach((item) => {
            if (!holdingTypeWiseData[item.detail_holding_type]) {
                holdingTypeWiseData[item.detail_holding_type] = 0;
            }
            holdingTypeWiseData[item.detail_holding_type] += item.portfolio_weighting_AVG;
        });
        let getData = await (0, scheme_handler_1.findHoldingTypeData)(body);
        getData = JSON.parse(JSON.stringify(getData));
        let domesticEquityData = [];
        let otherData = [];
        getData.forEach((item) => {
            // if (!holdingTypeWiseData[item.detail_holding_type]) {
            //     holdingTypeWiseData[item.detail_holding_type] = 0;
            // }
            // holdingTypeWiseData[item.detail_holding_type] += item.portfolio_weighting;
            if (item?.detail_holding_type == "EQUITY") {
                domesticEquityData.push(item);
            }
            else {
                otherData.push(item);
            }
        });
        let findAllData = {
            holdingTypeWiseData, domesticEquityData, otherData
        };
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, findAllData, "get data");
    }
    catch (error) {
        error_logger_1.default.write({ type: "get-holdingData error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post(`/get-ratio-scheme-data`, tokenMiddleWare, async (req, res) => {
    try {
        let body = req.body;
        let findRatio = await (0, scheme_handler_1.getRatioSchemeData)(body);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, findRatio, "get data");
    }
    catch (error) {
        error_logger_1.default.write({ type: "get-ratio-scheme-data error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/get-mutual-related-scheme-data", tokenMiddleWare, async (req, res) => {
    try {
        let body = req.body;
        let findData = await (0, scheme_handler_1.findMutualRelatedSchemeData)(body);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, findData, "get data");
    }
    catch (error) {
        error_logger_1.default.write({ type: "get-mutual-related-scheme-data error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get("/get-mutual-holdingData", tokenMiddleWare, async (req, res) => {
    try {
        const currentDate = new Date();
        // Calculate the first day of the previous month (June 1st)
        // const startOfPreviousMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() - 3, 2);
        // Get the current date
        // const now = new Date();
        // Subtract 1 month
        // const previousMonth = subMonths(now, 1);
        // Get the last day of the previous month
        // const endOfLastMonth = endOfMonth(previousMonth);
        const endOfLastMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0, 23, 59, 59, 999);
        let query = {
            ...req.query,
            // startOfPreviousMonth: startOfPreviousMonth,
            endOfPreviousMonth: endOfLastMonth
        };
        let getData = await (0, scheme_handler_1.findMutualHoldingTypeData)(query);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, getData, "get data");
    }
    catch (error) {
        error_logger_1.default.write({ type: "get-mutual-holdingData error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
module.exports = router;

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const proses_jwt_1 = __importDefault(require("proses-jwt"));
const proses_response_1 = require("proses-response");
let { tokenMiddleWare, generateToken } = proses_jwt_1.default;
const error_logger_1 = __importDefault(require("../../db/core/logger/error-logger"));
const encryptResponse_service_1 = require("../../services/encryptResponse-service");
const mfu_service_1 = require("../../services/mfu.service");
const mfu_scheme_service_1 = require("../../services/mfu.scheme.service");
const path_1 = __importDefault(require("path"));
const mfu_transaction_service_1 = require("../../services/mfu.transaction.service");
const environment_1 = __importDefault(require("../../environment"));
const config_1 = __importDefault(require("../../config/config"));
const router = express_1.default.Router();
const dotenv = require('dotenv');
dotenv.config({ path: path_1.default.join(__dirname, '../../.env') });
const config = config_1.default[environment_1.default];
const mfu = config.mfu;
//payezz api added by aditya
router.get('/searchByCanPayEzz/:can_id', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { can_id } = req.params;
        const results = await (0, mfu_scheme_service_1.searchByCanPayEzz)(can_id);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
            // message: Found ${results.length} records for ISIN: ${pri_isin}
        }, "viewCanDetails");
    }
    catch (error) {
        error_logger_1.default.write({ type: "viewCanDetails error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//can master details devopled by Aditya Gupta
router.get('/amc/:amc_id', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { amc_id } = req.params;
        const results = await (0, mfu_scheme_service_1.searchByAmcId)(amc_id);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
            // message: Found ${results.length} records for ISIN: ${pri_isin}
        }, "searchByISIN");
    }
    catch (error) {
        error_logger_1.default.write({ type: "searchByAmcId error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//can master details devopled by Aditya Gupta
router.get('/can/:can_id', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { can_id } = req.params;
        console.log("inside the searchByCan");
        const results = await (0, mfu_scheme_service_1.searchByCan)(can_id);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
            // message: Found ${results.length} records for ISIN: ${pri_isin}
        }, "searchByCan");
    }
    catch (error) {
        error_logger_1.default.write({ type: "searchByCan error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//can bank detail table name-testing_mfu_bank_details
router.get('/mfuBankDetails/:can_id', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { can_id } = req.params;
        const results = await (0, mfu_scheme_service_1.searchByCanIdmfuBankDetails)(can_id);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
            // message: Found ${results.length} records for ISIN: ${pri_isin}
        }, "searchByCanIdmfuBankDetails");
    }
    catch (error) {
        error_logger_1.default.write({ type: "searchByAmcId error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//can bank detail table name-testing_mfu_bank_details
router.get('/searchByCanIdMfuFolioDtl/:can_id', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { can_id } = req.params;
        const results = await (0, mfu_scheme_service_1.searchByCanIdMfuFolioDtl)(can_id);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
            // message: Found ${results.length} records for ISIN: ${pri_isin}
        }, "searchByCanIdMfuFolioDtl");
    }
    catch (error) {
        error_logger_1.default.write({ type: "searchByCanIdMfuFolioDtl error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//can all data from the joining concept 
router.get('/viewCanDetails/:can_id', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { can_id } = req.params;
        const results = await (0, mfu_scheme_service_1.viewCanDetails)(can_id);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
            // message: Found ${results.length} records for ISIN: ${pri_isin}
        }, "viewCanDetails");
    }
    catch (error) {
        error_logger_1.default.write({ type: "viewCanDetails error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get('/isin/:pri_isin', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { pri_isin } = req.params;
        const results = await (0, mfu_scheme_service_1.searchByISIN)(pri_isin);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
            message: `Found ${results.length} records for ISIN: ${pri_isin}`
        }, "searchByISIN");
    }
    catch (error) {
        error_logger_1.default.write({ type: "searchByISIN error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get('/isin/:pri_isin', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { pri_isin } = req.params;
        const results = await (0, mfu_scheme_service_1.searchByISIN)(pri_isin);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
            message: `Found ${results.length} records for ISIN: ${pri_isin}`
        }, "searchByISIN");
    }
    catch (error) {
        error_logger_1.default.write({ type: "searchByISIN error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post('/morningstar', async (req, res) => {
    try {
        const body = req.body;
        const results = await (0, mfu_scheme_service_1.searchMorningstarFundByName)(body.fundname);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
            message: `Found ${results.length} records for ms_fullname: ${body.fundname}`
        }, "searchByFundName");
    }
    catch (error) {
        error_logger_1.default.write({ type: "searchByFundName error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get("/generate-reference", async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        // You can optionally pass a date from body if needed
        const date = body?.date ? new Date(body.date) : new Date();
        const reference = await (0, mfu_service_1.generateReference)(date);
        // You can customize this response if you're encrypting or wrapping it
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, { reference }, "generateReference");
    }
    catch (error) {
        error_logger_1.default.write({ type: "generateReference error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//Create CAN
router.post("/can-register", async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        let response = await (0, mfu_service_1.MFUCanFillEezzService)(body);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, response, "MFUCanFillEezzService");
    }
    catch (error) {
        error_logger_1.default.write({ type: "can MFUCanFillEezzService error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/can-bank-validation", async (req, res) => {
    try {
        const body = req.body;
        let response = await (0, mfu_service_1.ApiFinTechBankValidationService)(body);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, response, "ApiFinTechBankValidationService ");
    }
    catch (error) {
        error_logger_1.default.write({ type: "Bank ApiFinTechBankValidationService error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/can-fetch", async (req, res) => {
    try {
        const body = req.body;
        let response = await (0, mfu_service_1.ApiFinTechCanFetchService)(body);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, response, "ApiFinTechCanFetchService");
    }
    catch (error) {
        error_logger_1.default.write({ type: "fetch ApiFinTechCanFetchService error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/can-folio-validation", async (req, res) => {
    try {
        const body = req.body;
        let response = await (0, mfu_service_1.ApiFinTechCanFolioValService)(body);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, response, "ApiFinTechCanFolioValService");
    }
    catch (error) {
        error_logger_1.default.write({ type: "fetch ApiFinTechCanFolioValService error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/can-validation", async (req, res) => {
    try {
        const body = req.body;
        let response = await (0, mfu_service_1.ApiFinTechCanValidationService)(body);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, response, "ApiFinTechCanValidationService");
    }
    catch (error) {
        error_logger_1.default.write({ type: "fetch ApiFinTechCanValidationService error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/fetch-utrn", async (req, res) => {
    try {
        const body = req.body;
        let response = await (0, mfu_service_1.ApiFinTechFetchUtrn)(body);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, response, "ApiFinTechFetchUtrn");
    }
    catch (error) {
        error_logger_1.default.write({ type: "fetch ApiFinTechFetchUtrn error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/inv-con-view", async (req, res) => {
    try {
        const body = req.body;
        let response = await (0, mfu_service_1.ApiFinTechInvConsentViewService)(body);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, response, "ApiFinTechInvConsentViewService");
    }
    catch (error) {
        error_logger_1.default.write({ type: "fetch ApiFinTechInvConsentViewService error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/prn-validation", async (req, res) => {
    try {
        const body = req.body;
        let response = await (0, mfu_service_1.ApiFinTechPRNValidationService)(body);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, response, "ApiFinTechPRNValidationService");
    }
    catch (error) {
        error_logger_1.default.write({ type: "fetch ApiFinTechPRNValidationService error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/txn-auth-details", async (req, res) => {
    try {
        const body = req.body;
        let response = await (0, mfu_service_1.ApiFinTechTxnAuthDetService)(body);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, response, "ApiFinTechTxnAuthDetService");
    }
    catch (error) {
        error_logger_1.default.write({ type: "fetch ApiFinTechTxnAuthDetService error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/txn-history", async (req, res) => {
    try {
        const body = req.body;
        let response = await (0, mfu_service_1.ApiFinTechTxnHistoryService)(body);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, response, "ApiFinTechTxnHistoryService");
    }
    catch (error) {
        error_logger_1.default.write({ type: "fetch ApiFinTechTxnHistoryService error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/txn-normal", async (req, res) => {
    try {
        const body = req.body;
        //console.log(body)
        let response = await (0, mfu_service_1.ApiFinTechNormalTxnService)(body?.transaction);
        const ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress;
        console.log('Client IP:', ip);
        //let response: any = await createTransaction(body.transaction, body?.investor_id, body?.isin);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, response, "ApiFinTechNormalTxnService");
    }
    catch (error) {
        error_logger_1.default.write({ type: "fetch ApiFinTechNormalTxnService error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/txn-systematic", async (req, res) => {
    try {
        const body = req.body;
        let response = await (0, mfu_service_1.ApiFinTechSystematicTxnService)(body);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, response, "ApiFinTechSystematicTxnService");
        // sendEncryptedResponse(res,  response, "Can onboarding");
    }
    catch (error) {
        error_logger_1.default.write({ type: "fetch ApiFinTechSystematicTxnService error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/txn-approval", async (req, res) => {
    try {
        const body = req.body;
        let response = await (0, mfu_service_1.ApiFinTechTxnApprovalService)(body);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, response, "ApiFinTechTxnApprovalService");
        // sendEncryptedResponse(res,  response, "Can onboarding");
    }
    catch (error) {
        error_logger_1.default.write({ type: "fetch ApiFinTechTxnApprovalService error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/syst-cancellation", async (req, res) => {
    try {
        const body = req.body;
        let response = await (0, mfu_service_1.ApiFinTechSystCancellationService)(body);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, response, "ApiFinTechSystCancellationService");
        // sendEncryptedResponse(res,  response, "Can onboarding");
    }
    catch (error) {
        error_logger_1.default.write({ type: "fetch ApiFinTechSystCancellationService error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/wppay-eez", async (req, res) => {
    try {
        const body = req.body;
        let response = await (0, mfu_service_1.ApiFinTechSwpPayEezService)(body);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, response, "ApiFinTechSwpPayEezService");
        // sendEncryptedResponse(res,  response, "Can onboarding");
    }
    catch (error) {
        error_logger_1.default.write({ type: "fetch ApiFinTechSwpPayEezService error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/inv-concent", async (req, res) => {
    try {
        const body = req.body;
        let response = await (0, mfu_service_1.ApiFinTechInvConsentEntryService)(body);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, response, "ApiFinTechInvConsentEntryService");
        // sendEncryptedResponse(res,  response, "Can onboarding");
    }
    catch (error) {
        error_logger_1.default.write({ type: "fetch ApiFinTechInvConsentEntryService error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//can master details devopled by Aditya Gupta
router.get('/amc/:amc_id', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { amc_id } = req.params;
        const results = await (0, mfu_scheme_service_1.searchByAmcId)(amc_id);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
            // message: Found ${results.length} records for ISIN: ${pri_isin}
        }, "searchByISIN");
    }
    catch (error) {
        error_logger_1.default.write({ type: "searchByAmcId error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//can master details devopled by Aditya Gupta
router.get('/can/:can_id', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { can_id } = req.params;
        console.log("inside the searchByCan");
        const results = await (0, mfu_scheme_service_1.searchByCan)(can_id);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
            // message: Found ${results.length} records for ISIN: ${pri_isin}
        }, "searchByISIN");
    }
    catch (error) {
        error_logger_1.default.write({ type: "searchByCan error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//can bank detail table name-testing_mfu_bank_details
router.get('/mfuBankDetails/:can_id', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { can_id } = req.params;
        const results = await (0, mfu_scheme_service_1.searchByCanIdmfuBankDetails)(can_id);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
            // message: Found ${results.length} records for ISIN: ${pri_isin}
        }, "searchByCanIdmfuBankDetails");
    }
    catch (error) {
        error_logger_1.default.write({ type: "searchByAmcId error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//can bank detail table name-testing_mfu_bank_details
router.get('/searchByCanIdMfuFolioDtl/:can_id', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { can_id } = req.params;
        const results = await (0, mfu_scheme_service_1.searchByCanIdMfuFolioDtl)(can_id);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
            // message: Found ${results.length} records for ISIN: ${pri_isin}
        }, "searchByCanIdMfuFolioDtl");
    }
    catch (error) {
        error_logger_1.default.write({ type: "searchByCanIdMfuFolioDtl error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//can all data from the joining concept 
router.get('/viewCanDetails/:can_id', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { can_id } = req.params;
        const results = await (0, mfu_scheme_service_1.viewCanDetails)(can_id);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
            // message: Found ${results.length} records for ISIN: ${pri_isin}
        }, "viewCanDetails");
    }
    catch (error) {
        error_logger_1.default.write({ type: "viewCanDetails error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//payezz api -Aditya Gupta - 09-07-2025
router.get('/searchByCanPayEzz/:can_id', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { can_id } = req.params;
        const results = await (0, mfu_scheme_service_1.searchByCanPayEzz)(can_id);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
            // message: Found ${results.length} records for ISIN: ${pri_isin}
        }, "viewCanDetails");
    }
    catch (error) {
        error_logger_1.default.write({ type: "viewCanDetails error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//payezz api -Aditya Gupta - 09-07-2025
router.get('/portfolioValuationData', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const results = await (0, mfu_scheme_service_1.portfolioValuationData)();
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
            // message: Found ${results.length} records for ISIN: ${pri_isin}
        }, "viewCanDetails");
    }
    catch (error) {
        error_logger_1.default.write({ type: "viewCanDetails error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post('/portfolio/search', async (req, res) => {
    try {
        const { pan, folio_no, scheme } = req.body;
        const results = await (0, mfu_scheme_service_1.portfolioSearch)({ pan, folio_no, scheme });
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: Array.isArray(results) ? results.length : (results ? 1 : 0),
        }, "viewPortfolioBySearch");
    }
    catch (error) {
        error_logger_1.default.write({ type: "viewPortfolioBySearch error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post('/investor/search', async (req, res) => {
    try {
        const { pan, folio_no, scheme } = req.body;
        const results = await (0, mfu_scheme_service_1.investorSearch)({ pan, folio_no, scheme });
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: Array.isArray(results) ? results.length : (results ? 1 : 0),
        }, "viewPortfolioBySearch");
    }
    catch (error) {
        error_logger_1.default.write({ type: "view Investor error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//written by @Aditya Gupta
//bank details can modification 
router.post("/can-modification-bank", async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        //let investor_id = 28
        //let response: any = await MFUCanFillEezzService(body,investor_id);
        let response = await (0, mfu_service_1.MFUCanFillEezzService)(body);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, response, "MFUCanFillEezzService");
        // sendEncryptedResponse(res,  response, "Can onboarding");
    }
    catch (error) {
        error_logger_1.default.write({ type: "can MFUCanFillEezzService error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//for mandate registration
router.get('/MfUtilityApiLogin', async (req, res) => {
    try {
        const results = await (0, mfu_service_1.MfUtilityApiLogin)();
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: Array.isArray(results) ? results.length : (results ? 1 : 0),
        }, "MfUtilityApiLogin");
    }
    catch (error) {
        error_logger_1.default.write({ type: "viewPortfgi olioBySearch error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get('/APIEPayEezzStatusService', async (req, res) => {
    try {
        const results = await (0, mfu_service_1.APIEPayEezzStatusService)(req.query);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
        }, "APIEPayEezzStatusService");
    }
    catch (error) {
        error_logger_1.default.write({ type: "viewPortfgi olioBySearch error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get('/APIePayEezzService', async (req, res) => {
    try {
        console.log("Request Body :- ", req.query);
        const results = await (0, mfu_service_1.APIePayEezzService)(req.query);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: Array.isArray(results) ? results.length : (results ? 1 : 0),
        }, "APIePayEezzService");
    }
    catch (error) {
        error_logger_1.default.write({ type: "viewPortfgi olioBySearch error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get('/mandates', async (req, res) => {
    try {
        const filters = req.query; // e.g. ?investor_id=123&can_id=ABC
        const results = await (0, mfu_service_1.getMandates)(filters);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: Array.isArray(results) ? results.length : (results ? 1 : 0),
        }, "mandates");
    }
    catch (error) {
        error_logger_1.default.write({ type: "viewPortfgi olioBySearch error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post('/mandates', async (req, res) => {
    try {
        const filters = req.body; // e.g. { investor_id: 123, can_id: 'ABC' }
        const results = await (0, mfu_service_1.getMandates)(filters);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: Array.isArray(results) ? results.length : (results ? 1 : 0),
        }, "mandates");
    }
    catch (error) {
        error_logger_1.default.write({ type: "viewPortfgi olioBySearch error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//written by @Aditya Gupta
//bank details can modification 
router.post("/can-modification-bank", async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        //let investor_id = 28
        //let response: any = await MFUCanFillEezzService(body,investor_id);
        let response = await (0, mfu_service_1.MFUCanFillEezzService)(body);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, response, "MFUCanFillEezzService");
    }
    catch (error) {
        error_logger_1.default.write({ type: "can MFUCanFillEezzService error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//code written by Aditya Gupta
router.post("/SendServerImage", async (req, res) => {
    try {
        // const fileName = req.query.file as string;
        const filepath = path_1.default.join(__dirname, '..', '..', '..', 'src');
        const imagePath = path_1.default.join(filepath, 'public', 'chequeDoc', '1753789484189-Screenshot (1).png');
        // Resolve absolute path to file
        console.log("Directory Name :=", imagePath);
        console.log("Uploading file:", imagePath);
        const result = await (0, mfu_service_1.APIUploadServerImageService)({
            param1: mfu.loginId,
            param2: mfu.password,
            param3: mfu.entityId,
            param4: "ECAN",
            param5: "AD",
            param6: "32195FF003",
            param8: "1#PC",
            imagePath: imagePath,
        });
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, { data: result, count: 1 }, "SendServerImage");
    }
    catch (error) {
        error_logger_1.default.write({ type: "SendServerImage error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/transaction/callback", async (req, res) => {
    const transactionData = req.body;
    const response = await (0, mfu_transaction_service_1.transactionCallback)(transactionData);
    console.log("Response from transactionCallback:", response);
    if (response) {
        console.log("Transaction logged successfully.");
        //res.redirect('https://vedantmf.com/transaction-status?id=' + encodeURIComponent(transactionData));
        res.redirect('http://localhost:3000/callback/transaction?id=' + encodeURIComponent(transactionData));
    } /*const response = JSON.parse(`{
            "msg": "{\"netBkPayDt\":{\"gorn\":\"25026LN1GM000015 \",\"payRefNo\":\"YUTI2636609209\",\"payRemarks\":\"Payment Success\",\"payStatus\":\"success\"}}"
        }`)*/
    //const transactionId = response?.netBkPayDt?.payRefNo || 'unknown'; // adapt based on your object
    //res.redirect('https://vedantmf.com/transaction-status?id=' + encodeURIComponent(transactionId));
    (0, encryptResponse_service_1.sendEncryptedResponse)(res, { data: response }, "Transaction Callback");
    //res.redirect('https://vedantmf.com/transaction-status?id=' + encodeURI(response));
    // console.log("Transaction callback received:", transactionData);
});
module.exports = router;

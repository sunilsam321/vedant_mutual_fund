import express from "express";

import prosesjwt from "proses-jwt";
import {
    serverError
} from "proses-response";
let { tokenMiddleWare, generateToken } = prosesjwt;

import ErrorLogger from "../../db/core/logger/error-logger";
import { sendEncryptedResponse } from "../../services/encryptResponse-service";
import {
    MFUCanFillEezzService, ApiFinTechBankValidationService, ApiFinTechFetchUtrn, ApiFinTechCanFetchService,
    ApiFinTechCanFolioValService, ApiFinTechCanValidationService, ApiFinTechInvConsentEntryService, ApiFinTechInvConsentViewService,
    ApiFinTechNormalTxnService, ApiFinTechPRNValidationService, ApiFinTechSwpPayEezService, ApiFinTechSystCancellationService,
    ApiFinTechSystematicTxnService, ApiFinTechTxnApprovalService, ApiFinTechTxnAuthDetService, ApiFinTechTxnHistoryService, generateReference,
    MfUtilityApiLogin, APIePayEezzService,
    APIUploadServerImageService,
    getMandates,
    APIEPayEezzStatusService



} from "../../services/mfu.service";

import { searchByAmcId, searchByCan, searchByCanIdmfuBankDetails, searchByCanIdMfuFolioDtl, viewCanDetails, searchByCanPayEzz, portfolioValuationData, portfolioSearch, searchByISIN, getFoliosByPanAndScheme, investorSearch, searchMorningstarFundByName } from "../../services/mfu.scheme.service";
import path from "path";
import { createTransaction, transactionCallback } from "../../services/mfu.transaction.service";
import environment from "../../environment";
import configs from "../../config/config";
const router = express.Router();

const dotenv = require('dotenv');
dotenv.config({ path: path.join(__dirname, '../../.env') });

const config = (configs as { [key: string]: any })[environment];
const mfu = config.mfu;

//payezz api added by aditya


router.get('/searchByCanPayEzz/:can_id', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { can_id } = req.params;
        const results = await searchByCanPayEzz(can_id);

        sendEncryptedResponse(res, {
            data: results,
            count: results.length,
            // message: Found ${results.length} records for ISIN: ${pri_isin}
        }, "viewCanDetails");
    } catch (error) {
        ErrorLogger.write({ type: "viewCanDetails error :- ", error });
        serverError(res, error);
    }
});



//can master details devopled by Aditya Gupta

router.get('/amc/:amc_id', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { amc_id } = req.params;

        const results = await searchByAmcId(amc_id);

        sendEncryptedResponse(res, {
            data: results,
            count: results.length,
            // message: Found ${results.length} records for ISIN: ${pri_isin}
        }, "searchByISIN");
    } catch (error) {
        ErrorLogger.write({ type: "searchByAmcId error :- ", error });
        serverError(res, error);
    }
});

//can master details devopled by Aditya Gupta

router.get('/can/:can_id', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { can_id } = req.params;
        console.log("inside the searchByCan");

        const results = await searchByCan(can_id);

        sendEncryptedResponse(res, {
            data: results,
            count: results.length,
            // message: Found ${results.length} records for ISIN: ${pri_isin}
        }, "searchByCan");
    } catch (error) {
        ErrorLogger.write({ type: "searchByCan error :- ", error });
        serverError(res, error);
    }
});

//can bank detail table name-testing_mfu_bank_details
router.get('/mfuBankDetails/:can_id', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { can_id } = req.params;

        const results = await searchByCanIdmfuBankDetails(can_id);

        sendEncryptedResponse(res, {
            data: results,
            count: results.length,
            // message: Found ${results.length} records for ISIN: ${pri_isin}
        }, "searchByCanIdmfuBankDetails");
    } catch (error) {
        ErrorLogger.write({ type: "searchByAmcId error :- ", error });
        serverError(res, error);
    }
});



//can bank detail table name-testing_mfu_bank_details
router.get('/searchByCanIdMfuFolioDtl/:can_id', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { can_id } = req.params;

        const results = await searchByCanIdMfuFolioDtl(can_id);

        sendEncryptedResponse(res, {
            data: results,
            count: results.length,
            // message: Found ${results.length} records for ISIN: ${pri_isin}
        }, "searchByCanIdMfuFolioDtl");
    } catch (error) {
        ErrorLogger.write({ type: "searchByCanIdMfuFolioDtl error :- ", error });
        serverError(res, error);
    }
});


//can all data from the joining concept 
router.get('/viewCanDetails/:can_id', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { can_id } = req.params;
        const results = await viewCanDetails(can_id);

        sendEncryptedResponse(res, {
            data: results,
            count: results.length,
            // message: Found ${results.length} records for ISIN: ${pri_isin}
        }, "viewCanDetails");
    } catch (error) {
        ErrorLogger.write({ type: "viewCanDetails error :- ", error });
        serverError(res, error);
    }
});


router.get('/isin/:pri_isin', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { pri_isin } = req.params;

        const results = await searchByISIN(pri_isin);

        sendEncryptedResponse(res, {
            data: results,
            count: results.length,
            message: `Found ${results.length} records for ISIN: ${pri_isin}`
        }, "searchByISIN");
    } catch (error) {
        ErrorLogger.write({ type: "searchByISIN error :- ", error });
        serverError(res, error);
    }
});


router.get('/isin/:pri_isin', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { pri_isin } = req.params;

        const results = await searchByISIN(pri_isin);

        sendEncryptedResponse(res, {
            data: results,
            count: results.length,
            message: `Found ${results.length} records for ISIN: ${pri_isin}`
        }, "searchByISIN");
    } catch (error) {
        ErrorLogger.write({ type: "searchByISIN error :- ", error });
        serverError(res, error);
    }
});


router.post('/morningstar', async (req, res) => {
    try {
        const body = req.body;

        const results = await searchMorningstarFundByName(body.fundname);

        sendEncryptedResponse(res, {
            data: results,
            count: results.length,
            message: `Found ${results.length} records for ms_fullname: ${body.fundname}`
        }, "searchByFundName");
    } catch (error) {
        ErrorLogger.write({ type: "searchByFundName error :- ", error });
        serverError(res, error);
    }
});



router.get("/generate-reference", async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;

        // You can optionally pass a date from body if needed
        const date = body?.date ? new Date(body.date) : new Date();

        const reference = await generateReference(date);

        // You can customize this response if you're encrypting or wrapping it
        sendEncryptedResponse(res, { reference }, "generateReference");

    } catch (error) {
        ErrorLogger.write({ type: "generateReference error :- ", error });
        serverError(res, error);
    }
});


//Create CAN

router.post("/can-register", async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers

        let response: any = await MFUCanFillEezzService(body);
        sendEncryptedResponse(res, response, "MFUCanFillEezzService");
    } catch (error) {
        ErrorLogger.write({ type: "can MFUCanFillEezzService error :- ", error });
        serverError(res, error);
    }
});


router.post("/can-bank-validation", async (req, res) => {
    try {
        const body = req.body;

        let response: any = await ApiFinTechBankValidationService(body);

        sendEncryptedResponse(res, response, "ApiFinTechBankValidationService ");
    } catch (error) {
        ErrorLogger.write({ type: "Bank ApiFinTechBankValidationService error", error });
        serverError(res, error);
    }
});

router.post("/can-fetch", async (req, res) => {
    try {
        const body = req.body;

        let response: any = await ApiFinTechCanFetchService(body);

        sendEncryptedResponse(res, response, "ApiFinTechCanFetchService");
    } catch (error) {
        ErrorLogger.write({ type: "fetch ApiFinTechCanFetchService error", error });
        serverError(res, error);
    }
});

router.post("/can-folio-validation", async (req, res) => {
    try {
        const body = req.body;

        let response: any = await ApiFinTechCanFolioValService(body);

        sendEncryptedResponse(res, response, "ApiFinTechCanFolioValService");
    } catch (error) {
        ErrorLogger.write({ type: "fetch ApiFinTechCanFolioValService error", error });
        serverError(res, error);
    }
});

router.post("/can-validation", async (req, res) => {
    try {
        const body = req.body;

        let response: any = await ApiFinTechCanValidationService(body);

        sendEncryptedResponse(res, response, "ApiFinTechCanValidationService");
    } catch (error) {
        ErrorLogger.write({ type: "fetch ApiFinTechCanValidationService error", error });
        serverError(res, error);
    }
});



router.post("/fetch-utrn", async (req, res) => {
    try {
        const body = req.body;

        let response: any = await ApiFinTechFetchUtrn(body);

        sendEncryptedResponse(res, response, "ApiFinTechFetchUtrn");
    } catch (error) {
        ErrorLogger.write({ type: "fetch ApiFinTechFetchUtrn error", error });
        serverError(res, error);
    }
});

router.post("/inv-con-view", async (req, res) => {
    try {
        const body = req.body;

        let response: any = await ApiFinTechInvConsentViewService(body);

        sendEncryptedResponse(res, response, "ApiFinTechInvConsentViewService");
    } catch (error) {
        ErrorLogger.write({ type: "fetch ApiFinTechInvConsentViewService error", error });
        serverError(res, error);
    }
});

router.post("/prn-validation", async (req, res) => {
    try {
        const body = req.body;

        let response: any = await ApiFinTechPRNValidationService(body);

        sendEncryptedResponse(res, response, "ApiFinTechPRNValidationService");
    } catch (error) {
        ErrorLogger.write({ type: "fetch ApiFinTechPRNValidationService error", error });
        serverError(res, error);
    }
});

router.post("/txn-auth-details", async (req, res) => {
    try {
        const body = req.body;

        let response: any = await ApiFinTechTxnAuthDetService(body);

        sendEncryptedResponse(res, response, "ApiFinTechTxnAuthDetService");
    } catch (error) {
        ErrorLogger.write({ type: "fetch ApiFinTechTxnAuthDetService error", error });
        serverError(res, error);
    }
});

router.post("/txn-history", async (req, res) => {
    try {
        const body = req.body;

        let response: any = await ApiFinTechTxnHistoryService(body);

        sendEncryptedResponse(res, response, "ApiFinTechTxnHistoryService");
    } catch (error) {
        ErrorLogger.write({ type: "fetch ApiFinTechTxnHistoryService error", error });
        serverError(res, error);
    }
});

router.post("/txn-normal", async (req, res) => {
    try {
        const body = req.body;
        //console.log(body)
        let response: any = await ApiFinTechNormalTxnService(body?.transaction);

        const ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress;
        console.log('Client IP:', ip);
        //let response: any = await createTransaction(body.transaction, body?.investor_id, body?.isin);

        sendEncryptedResponse(res, response, "ApiFinTechNormalTxnService");
    } catch (error) {
        ErrorLogger.write({ type: "fetch ApiFinTechNormalTxnService error", error });
        serverError(res, error);

    }
});

router.post("/txn-systematic", async (req, res) => {
    try {
        const body = req.body;

        let response: any = await ApiFinTechSystematicTxnService(body);

        sendEncryptedResponse(res, response, "ApiFinTechSystematicTxnService");
        // sendEncryptedResponse(res,  response, "Can onboarding");
    } catch (error) {
        ErrorLogger.write({ type: "fetch ApiFinTechSystematicTxnService error", error });
        serverError(res, error);
    }
});





router.post("/txn-approval", async (req, res) => {
    try {
        const body = req.body;


        let response: any = await ApiFinTechTxnApprovalService(body);

        sendEncryptedResponse(res, response, "ApiFinTechTxnApprovalService");
        // sendEncryptedResponse(res,  response, "Can onboarding");
    } catch (error) {
        ErrorLogger.write({ type: "fetch ApiFinTechTxnApprovalService error", error });
        serverError(res, error);
    }
});




router.post("/syst-cancellation", async (req, res) => {
    try {
        const body = req.body;

        let response: any = await ApiFinTechSystCancellationService(body);

        sendEncryptedResponse(res, response, "ApiFinTechSystCancellationService");
        // sendEncryptedResponse(res,  response, "Can onboarding");
    } catch (error) {
        ErrorLogger.write({ type: "fetch ApiFinTechSystCancellationService error", error });
        serverError(res, error);
    }
});
router.post("/wppay-eez", async (req, res) => {
    try {
        const body = req.body;

        let response: any = await ApiFinTechSwpPayEezService(body);

        sendEncryptedResponse(res, response, "ApiFinTechSwpPayEezService");
        // sendEncryptedResponse(res,  response, "Can onboarding");
    } catch (error) {
        ErrorLogger.write({ type: "fetch ApiFinTechSwpPayEezService error", error });
        serverError(res, error);
    }
});

router.post("/inv-concent", async (req, res) => {
    try {
        const body = req.body;

        let response: any = await ApiFinTechInvConsentEntryService(body);

        sendEncryptedResponse(res, response, "ApiFinTechInvConsentEntryService");
        // sendEncryptedResponse(res,  response, "Can onboarding");
    } catch (error) {
        ErrorLogger.write({ type: "fetch ApiFinTechInvConsentEntryService error", error });
        serverError(res, error);
    }
});


//can master details devopled by Aditya Gupta

router.get('/amc/:amc_id', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { amc_id } = req.params;

        const results = await searchByAmcId(amc_id);

        sendEncryptedResponse(res, {
            data: results,
            count: results.length,
            // message: Found ${results.length} records for ISIN: ${pri_isin}
        }, "searchByISIN");
    } catch (error) {
        ErrorLogger.write({ type: "searchByAmcId error :- ", error });
        serverError(res, error);
    }
});

//can master details devopled by Aditya Gupta

router.get('/can/:can_id', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { can_id } = req.params;
        console.log("inside the searchByCan");

        const results = await searchByCan(can_id);

        sendEncryptedResponse(res, {
            data: results,
            count: results.length,
            // message: Found ${results.length} records for ISIN: ${pri_isin}
        }, "searchByISIN");
    } catch (error) {
        ErrorLogger.write({ type: "searchByCan error :- ", error });
        serverError(res, error);
    }
});

//can bank detail table name-testing_mfu_bank_details
router.get('/mfuBankDetails/:can_id', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { can_id } = req.params;

        const results = await searchByCanIdmfuBankDetails(can_id);

        sendEncryptedResponse(res, {
            data: results,
            count: results.length,
            // message: Found ${results.length} records for ISIN: ${pri_isin}
        }, "searchByCanIdmfuBankDetails");
    } catch (error) {
        ErrorLogger.write({ type: "searchByAmcId error :- ", error });
        serverError(res, error);
    }
});




//can bank detail table name-testing_mfu_bank_details
router.get('/searchByCanIdMfuFolioDtl/:can_id', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { can_id } = req.params;

        const results = await searchByCanIdMfuFolioDtl(can_id);

        sendEncryptedResponse(res, {
            data: results,
            count: results.length,
            // message: Found ${results.length} records for ISIN: ${pri_isin}
        }, "searchByCanIdMfuFolioDtl");
    } catch (error) {
        ErrorLogger.write({ type: "searchByCanIdMfuFolioDtl error :- ", error });
        serverError(res, error);
    }
});



//can all data from the joining concept 
router.get('/viewCanDetails/:can_id', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { can_id } = req.params;
        const results = await viewCanDetails(can_id);

        sendEncryptedResponse(res, {
            data: results,
            count: results.length,
            // message: Found ${results.length} records for ISIN: ${pri_isin}
        }, "viewCanDetails");
    } catch (error) {
        ErrorLogger.write({ type: "viewCanDetails error :- ", error });
        serverError(res, error);
    }
});

//payezz api -Aditya Gupta - 09-07-2025
router.get('/searchByCanPayEzz/:can_id', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { can_id } = req.params;
        const results = await searchByCanPayEzz(can_id);

        sendEncryptedResponse(res, {
            data: results,
            count: results.length,
            // message: Found ${results.length} records for ISIN: ${pri_isin}
        }, "viewCanDetails");
    } catch (error) {
        ErrorLogger.write({ type: "viewCanDetails error :- ", error });
        serverError(res, error);
    }
});



//payezz api -Aditya Gupta - 09-07-2025
router.get('/portfolioValuationData', async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const results = await portfolioValuationData();

        sendEncryptedResponse(res, {
            data: results,
            count: results.length,
            // message: Found ${results.length} records for ISIN: ${pri_isin}
        }, "viewCanDetails");
    } catch (error) {
        ErrorLogger.write({ type: "viewCanDetails error :- ", error });
        serverError(res, error);
    }
});

router.post('/portfolio/search', async (req, res) => {
    try {
        const { pan, folio_no, scheme } = req.body;

        const results = await portfolioSearch({ pan, folio_no, scheme });

        sendEncryptedResponse(res, {
            data: results,
            count: Array.isArray(results) ? results.length : (results ? 1 : 0),
        }, "viewPortfolioBySearch");

    } catch (error) {
        ErrorLogger.write({ type: "viewPortfolioBySearch error :- ", error });
        serverError(res, error);
    }
});


router.post('/investor/search', async (req, res) => {
    try {
        const { pan, folio_no, scheme } = req.body;
        const results = await investorSearch({ pan, folio_no, scheme });

        sendEncryptedResponse(res, {
            data: results,
            count: Array.isArray(results) ? results.length : (results ? 1 : 0),
        }, "viewPortfolioBySearch");

    } catch (error) {
        ErrorLogger.write({ type: "view Investor error :- ", error });
        serverError(res, error);
    }
});



//written by @Aditya Gupta
//bank details can modification 
router.post("/can-modification-bank", async (req, res) => {

    try {
        const body = req.body;
        const header = req.headers

        //let investor_id = 28
        //let response: any = await MFUCanFillEezzService(body,investor_id);

        let response: any = await MFUCanFillEezzService(body);

        sendEncryptedResponse(res, response, "MFUCanFillEezzService");
        // sendEncryptedResponse(res,  response, "Can onboarding");
    } catch (error) {
        ErrorLogger.write({ type: "can MFUCanFillEezzService error :- ", error });
        serverError(res, error);
    }
});
//for mandate registration
router.get('/MfUtilityApiLogin', async (req, res) => {
    try {

        const results = await MfUtilityApiLogin();
        sendEncryptedResponse(res, {
            data: results,
            count: Array.isArray(results) ? results.length : (results ? 1 : 0),
        }, "MfUtilityApiLogin");

    } catch (error) {
        ErrorLogger.write({ type: "viewPortfgi olioBySearch error :- ", error });
        serverError(res, error);
    }
});

router.get('/APIEPayEezzStatusService', async (req, res) => {
    try {

        const results = await APIEPayEezzStatusService(req.query);
        sendEncryptedResponse(res, {
            data: results,
        }, "APIEPayEezzStatusService");

    } catch (error) {
        ErrorLogger.write({ type: "viewPortfgi olioBySearch error :- ", error });
        serverError(res, error);
    }
});


router.get('/APIePayEezzService', async (req, res) => {
    try {

        console.log("Request Body :- ", req.query)
        const results = await APIePayEezzService(req.query);

        sendEncryptedResponse(res, {
            data: results,
            count: Array.isArray(results) ? results.length : (results ? 1 : 0),
        }, "APIePayEezzService");

    } catch (error) {
        ErrorLogger.write({ type: "viewPortfgi olioBySearch error :- ", error });
        serverError(res, error);
    }
});



router.get('/mandates', async (req, res) => {
    try {
        const filters = req.query; // e.g. ?investor_id=123&can_id=ABC
        const results = await getMandates(filters);
        sendEncryptedResponse(res, {
            data: results,
            count: Array.isArray(results) ? results.length : (results ? 1 : 0),
        }, "mandates");
    } catch (error) {
        ErrorLogger.write({ type: "viewPortfgi olioBySearch error :- ", error });
        serverError(res, error);
    }
});

router.post('/mandates', async (req, res) => {
    try {
        const filters = req.body; // e.g. { investor_id: 123, can_id: 'ABC' }
        const results = await getMandates(filters);
        sendEncryptedResponse(res, {
            data: results,
            count: Array.isArray(results) ? results.length : (results ? 1 : 0),
        }, "mandates");
    } catch (error) {
        ErrorLogger.write({ type: "viewPortfgi olioBySearch error :- ", error });
        serverError(res, error);
    }
});


//written by @Aditya Gupta
//bank details can modification 
router.post("/can-modification-bank", async (req, res) => {

    try {
        const body = req.body;
        const header = req.headers

        //let investor_id = 28
        //let response: any = await MFUCanFillEezzService(body,investor_id);

        let response: any = await MFUCanFillEezzService(body);

        sendEncryptedResponse(res, response, "MFUCanFillEezzService");
    } catch (error) {
        ErrorLogger.write({ type: "can MFUCanFillEezzService error :- ", error });
        serverError(res, error);
    }
});

//code written by Aditya Gupta


router.post("/SendServerImage", async (req, res) => {
    try {
        // const fileName = req.query.file as string;
        const filepath = path.join(__dirname, '..', '..', '..', 'src')
        const imagePath = path.join(filepath, 'public', 'chequeDoc', '1753789484189-Screenshot (1).png');
        // Resolve absolute path to file

        console.log("Directory Name :=", imagePath);


        console.log("Uploading file:", imagePath);

        const result = await APIUploadServerImageService({
            param1: mfu.loginId,
            param2: mfu.password,
            param3: mfu.entityId,
            param4: "ECAN",
            param5: "AD",
            param6: "32195FF003",
            param8: "1#PC",
            imagePath: imagePath,
        });

        sendEncryptedResponse(res, { data: result, count: 1 }, "SendServerImage");
    } catch (error) {
        ErrorLogger.write({ type: "SendServerImage error :- ", error });
        serverError(res, error);
    }
});

router.post("/transaction/callback", async (req, res) => {
    const transactionData = req.body;

    const response = await transactionCallback(transactionData)
    console.log("Response from transactionCallback:", response);
    if (response) {
        console.log("Transaction logged successfully.");
        //res.redirect('https://vedantmf.com/transaction-status?id=' + encodeURIComponent(transactionData));

        res.redirect('http://localhost:3000/callback/transaction?id=' + encodeURIComponent(transactionData));
    }   /*const response = JSON.parse(`{
            "msg": "{\"netBkPayDt\":{\"gorn\":\"25026LN1GM000015 \",\"payRefNo\":\"YUTI2636609209\",\"payRemarks\":\"Payment Success\",\"payStatus\":\"success\"}}"
        }`)*/

    //const transactionId = response?.netBkPayDt?.payRefNo || 'unknown'; // adapt based on your object
    //res.redirect('https://vedantmf.com/transaction-status?id=' + encodeURIComponent(transactionId));

    sendEncryptedResponse(res, { data: response }, "Transaction Callback");
    //res.redirect('https://vedantmf.com/transaction-status?id=' + encodeURI(response));
    // console.log("Transaction callback received:", transactionData);
})
module.exports = router;

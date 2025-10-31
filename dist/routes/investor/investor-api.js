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
const investor_service_1 = require("../../services/investor.service");
const kyc_handler_1 = require("../kyc-flow/kyc-handler");
const preparePayload_1 = require("../mfu/preparePayload");
const investor_handler_1 = require("./investor-handler");
const mfu_service_1 = require("../../services/mfu.service");
const constant_1 = require("../../utils/constant");
let { tokenMiddleWare } = proses_jwt_1.default;
const router = express_1.default.Router();
router.post("/cart", tokenMiddleWare, async (req, res) => {
    try {
        const user_id = req?.user?.id;
        // let findUser: any = await getBasicUserDetailByUserId(user_id);
        let findUser = await (0, investor_handler_1.getInvestorUserDetailByUserId)(user_id);
        findUser = JSON.parse(JSON.stringify(findUser));
        // let result: any = findUser.map((item: any) => {
        //     return { ...item, account_holdings: [...item.FirstAppUser, ...item.SecondAppUser, ...item.ThirdAppUser] }
        // })
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, findUser, "Cart List");
    }
    catch (error) {
        error_logger_1.default.write({ type: "cart error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/kyc-users", tokenMiddleWare, async (req, res) => {
    try {
        const investor_id = req?.body?.investor_id;
        let findUser = await (0, investor_handler_1.getBasicUserDetailByUserId)(investor_id);
        findUser = JSON.parse(JSON.stringify(findUser));
        const percentage = (Number(findUser?.last_kyc_step) / 8) * 100;
        const updatedMembers = findUser.GroupMemmber?.map((member) => {
            const memberPercentage = (Number(member?.last_kyc_step) / 8) * 100;
            return {
                ...member,
                percentage: memberPercentage,
            };
        });
        const finalData = {
            ...findUser,
            percentage,
            GroupMemmber: updatedMembers,
        };
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, finalData, "Users Investor List");
    }
    catch (error) {
        console.log(error);
        error_logger_1.default.write({ type: "by-users error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//Added by rakesh sinha on dated 07-Aug-2025
router.get("/search/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const results = await (0, investor_service_1.getInvestor)(id);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
        }, "search Investor By Id");
    }
    catch (error) {
        error_logger_1.default.write({ type: "search by Investor Id error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/create-holding", async (req, res) => {
    try {
        const investorId = req.body.investorId;
        const secondInvestorId = req.body.secondInvestorId || null;
        const thirdInvestorId = req.body.thirdInvestorId || null;
        const accountType = req.body.accountType;
        let investorData = await (0, kyc_handler_1.getUserSummary)(investorId);
        let secondInvestorData = await (0, kyc_handler_1.getUserSummary)(secondInvestorId);
        let parsedInvestor = JSON.parse(JSON.stringify(investorData));
        let groupLeaderId = parsedInvestor?.group_leader_id;
        const payload = (0, preparePayload_1.preparePayload)(parsedInvestor);
        let response = await (0, mfu_service_1.MFUCanFillEezzService)(payload);
        const result = response?.CANIndFillEezzResp;
        /*const response = {
          CANIndFillEezzResp: {
            RESP_HEADER: {
              ENTITY_ID: "40008I",
              UNIQUE_ID: "REQ_00000081",
              REQUEST_TYPE: "CANINDREG",
              VERSION_NO: "1.00",
              TIMESTAMP: "2025-08-12T17:54:40",
              RES_CODE: "0",
              RES_MSG: "Success",
            },
            RESP_BODY: {
              CAN: "32224FF002",
              NOM_VER_LINK_H1:
                "https://14.141.212.169:4091/CanCDNVLinkViewAction.do?key=KnA8HPA3c2xzCTBrhpsUO9q7hS5atIQ37+o38kIlLMCn+YVLXcGnD6OGsOsCDSQcYMURVdsQTbNbh3rmar4EhHAHMnBII2dhvsDbXQaLN75pshaQ4BvYLUm/+t9DNh3YGGctE72s0E1iQP2Q7FucNkhJlbzA676jQG/Wmk1jBaujl8P8w3jYmjqt6ua31Sdx",
              NOM_VER_LINK_H2: "",
              NOM_VER_LINK_H3: "",
            },
          },
        };*/
        if (result?.RESP_HEADER?.RES_CODE == "0") {
            const _result = await (0, investor_service_1.addHolidingAccount)({
                investor_id: accountType === "SI" ? investorId : groupLeaderId,
                first_investor_id: investorId,
                second_investor_id: secondInvestorId,
                third_investor_id: thirdInvestorId,
                account_holding_type: constant_1.ACCOUNT_TYPE.find((opt) => opt.value === accountType)?.code,
                CAN_Id: result?.RESP_BODY?.CAN,
            });
        }
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: response,
            count: parsedInvestor,
        }, "search Investor By Id");
    }
    catch (error) {
        error_logger_1.default.write({ type: "search by Investor Id error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get("/account-holding/:id", async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { id } = req.params;
        const results = await (0, investor_service_1.getAccountHolding)(id);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
        }, "search Investor By Id");
    }
    catch (error) {
        error_logger_1.default.write({ type: "search by Investor Id error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get("/investor-bank/:id", async (req, res) => {
    try {
        const body = req.body;
        const header = req.headers;
        const { id } = req.params;
        const results = await (0, investor_service_1.getInvestorBank)(id);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, {
            data: results,
            count: results.length,
        }, "search Investor Bank List");
    }
    catch (error) {
        error_logger_1.default.write({
            type: "search by Investor Bank List error :- ",
            error,
        });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get("/getAllInvestorList", tokenMiddleWare, async (req, res) => {
    try {
        let query = { ...req.query, user: req.user };
        let allData = await (0, investor_handler_1.getAllInvestorList)(query);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, allData, "Got all investor list");
    }
    catch (error) {
        error_logger_1.default.write({ type: "getAllInvestorList error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get("/getAllInvestorListWithCan", tokenMiddleWare, async (req, res) => {
    try {
        let query = { ...req.query, user: req.user };
        let allData = await (0, investor_handler_1.getAllInvestorListWithCan)(query);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, allData, "Got all investor list");
    }
    catch (error) {
        error_logger_1.default.write({ type: "getAllInvestorList error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get("/getAllFamilyHeadList", tokenMiddleWare, async (req, res) => {
    try {
        let allData = await (0, investor_handler_1.getAllFamilyHeadList)();
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, allData, "Got all family head list");
    }
    catch (error) {
        error_logger_1.default.write({ type: "getAllFamilyHeadList error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get("/getAllPartnerList", tokenMiddleWare, async (req, res) => {
    try {
        let allData = await (0, investor_handler_1.getAllPartnerList)();
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, allData, "Got all partner list");
    }
    catch (error) {
        error_logger_1.default.write({ type: "getAllPartnerList error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get("/getAllRMList", tokenMiddleWare, async (req, res) => {
    try {
        let allData = await (0, investor_handler_1.getAllRMList)();
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, allData, "Got all rm list");
    }
    catch (error) {
        error_logger_1.default.write({ type: "getAllRMList error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.put("/updateIvestor/:id", tokenMiddleWare, async (req, res) => {
    try {
        let updateData = await (0, investor_handler_1.updateIvestor)(req.body, req.params);
        updateData = JSON.parse(JSON.stringify(updateData[1][0]));
        let payload = {
            rm_id: req.body.rm_id,
        };
        // await updateUserRegistration(payload, updateData.partner_id);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, updateData, "Data Updated Successfully");
    }
    catch (error) {
        error_logger_1.default.write({ type: "updateIvestor error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get("/findFamilyHeadList/:id", tokenMiddleWare, async (req, res) => {
    try {
        const results = await (0, investor_handler_1.findFamilyHeadList)(req.params);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, results, "search Family Head List");
    }
    catch (error) {
        error_logger_1.default.write({ type: "findFamilyHeadList error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.delete("/deleteInvestor/:id", tokenMiddleWare, async (req, res) => {
    try {
        const results = await (0, investor_handler_1.deleteInvestor)(req.params);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, results, "delete Investor");
    }
    catch (error) {
        error_logger_1.default.write({ type: "deleteInvestor error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.delete("/investorMappingUpdate/:id", tokenMiddleWare, async (req, res) => {
    try {
        let findInvestor = await (0, investor_handler_1.findFamilyHeadList)(req.params);
        findInvestor = JSON.parse(JSON.stringify(findInvestor));
        let findIds = findInvestor.map((investor) => investor.id);
        let results = await (0, investor_handler_1.investorMappingUpdate)(findIds);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, results, "delete investorMappingUpdate");
    }
    catch (error) {
        error_logger_1.default.write({ type: "investorMappingUpdate error :- ", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
module.exports = router;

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
const risk_profile_handler_1 = require("./risk-profile-handler");
let { tokenMiddleWare } = proses_jwt_1.default;
const control_db_1 = __importDefault(require("../../db/core/control-db"));
const constant_1 = require("../../utils/constant");
const router = express_1.default.Router();
//findAll dropdown
router.get("/getAllRiskQuestion", tokenMiddleWare, async (req, res) => {
    try {
        let allQuestion = await (0, risk_profile_handler_1.getAllRiskQuestion)();
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, allQuestion, "get AllQuestion");
    }
    catch (error) {
        error_logger_1.default.write({ type: "getAllRiskQuestion error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//post api
router.post("/add-question-answer", tokenMiddleWare, async (req, res) => {
    let t = await control_db_1.default.transaction();
    try {
        let data = req.body;
        let userId = req.user.id;
        const findOptionlQue = data?.answerList.filter((item) => {
            return item.queType == constant_1.questionType.optional;
        });
        const findInputQue = data?.answerList.filter((item) => {
            return item.queType == constant_1.questionType.input;
        });
        const findRangeQue = data?.answerList.filter((item) => {
            return item.queType == constant_1.questionType.range;
        });
        const optionlPoints = findOptionlQue?.reduce((n, { point }) => n + Number(point), 0);
        const inputPoints = findInputQue?.reduce((n, { point }) => n + Number(point), 0);
        const rangePoints = findRangeQue?.reduce((n, { point }) => n + Number(point), 0);
        let totalPoints = optionlPoints +
            inputPoints +
            rangePoints;
        let getRiskCategory = await (0, risk_profile_handler_1.getRiskCategoryByTotalPoint)(totalPoints);
        getRiskCategory = JSON.parse(JSON.stringify(getRiskCategory));
        const obj = {
            userId: userId,
            totalPoints,
            riskProfileId: getRiskCategory.id,
        };
        let userRiskProfile = await (0, risk_profile_handler_1.getUserRiskProfileById)(userId);
        let userRiskProfileData = {};
        if (userRiskProfile) {
            // If user already has a risk profile, update it
            userRiskProfileData = await (0, risk_profile_handler_1.updateUserRiskProfile)(obj, userId, t);
            userRiskProfileData = userRiskProfileData[1][0];
            // await updateInvestorRegistration(getRiskCategory.id, userId, t);
            // Update UserRiskProfileDetail
            const answer = data?.answerList.map((item) => {
                return { ...item, userId: userId };
            });
            ;
            await (0, risk_profile_handler_1.deleteUserProfileDetail)(userId, t);
            await (0, risk_profile_handler_1.addBulkUserProfileDetail)(answer, t);
        }
        else {
            // If user does not have a risk profile, create it
            userRiskProfileData = await (0, risk_profile_handler_1.addUserRiskProfile)(obj, t);
            // await updateInvestorRegistration(getRiskCategory.id, userId, t);
            const answer = data?.answerList.map((item) => {
                return { ...item, userId: userId };
            });
            await (0, risk_profile_handler_1.addBulkUserProfileDetail)(answer, t);
        }
        const responseObj = {
            totalPoints,
            porfile: getRiskCategory?.risk_type,
            risk_desc: getRiskCategory?.risk_desc,
            userRiskProfileData: JSON.parse(JSON.stringify(userRiskProfileData))
        };
        await t.commit();
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, responseObj, "Answers submitted successfully!");
    }
    catch (error) {
        await t.rollback();
        error_logger_1.default.write({ type: "add-question-answer error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//findAll dropdown
router.get("/get-risk-profile-investor", tokenMiddleWare, async (req, res) => {
    try {
        let userId = req.user.id;
        let data = await (0, risk_profile_handler_1.getRiskProfileInvestorByUserId)(userId);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, data, "get data");
    }
    catch (error) {
        error_logger_1.default.write({ type: "get-risk-profile-investor error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//find by id
router.get("/get-risk-category-id/:id", tokenMiddleWare, async (req, res) => {
    try {
        let data = await (0, risk_profile_handler_1.getRiskCategoryById)(req.params);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, data, "get data");
    }
    catch (error) {
        error_logger_1.default.write({ type: "get-risk-profile-investor error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//find by id
router.get("/get-allrisk-category", tokenMiddleWare, async (req, res) => {
    try {
        let data = await (0, risk_profile_handler_1.getAllRiskCategory)();
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, data, "get data");
    }
    catch (error) {
        error_logger_1.default.write({ type: "get-allrisk-category error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
module.exports = router;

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
const cart_handler_1 = require("./cart-handler");
const user_handler_1 = require("../user/user-handler");
const router = express_1.default.Router();
//find by id
router.post("/addfundExploreCardData", tokenMiddleWare, async (req, res) => {
    try {
        const body = req.body;
        console.log(body);
        let passObj = {
            investor_id: body.investor_id,
            scheme_id: body.scheme_id,
            user_id: body.user_id
        };
        let findData = await (0, cart_handler_1.findInvestorCartData)(passObj);
        findData = JSON.parse(JSON.stringify(findData));
        if (findData) {
            throw (0, proses_response_1.other)(res, 'This fund is already in your cart.');
        }
        const payload = {
            user_id: body.user_id,
            investor_id: body.investor_id,
            account_holding_id: body.account_holding_id,
            cart_type: body.cart_type,
            scheme_id: body.scheme_id,
            to_scheme_id: body.to_scheme_id || null,
            folio_number: body.folio_number,
            trans_amount: body.trans_amount,
            trans_units: body.trans_units || null,
            trans_start_date: body.trans_start_date,
            trans_end_date: body.trans_end_date || null,
            trans_type: body.trans_type,
            trans_months: body.trans_months || null,
            redeem_type: body.redeem_type || null,
            mandate_code: body.mandate_code || null,
            sip_exe_firstTrans: body.sip_exe_firstTrans || null,
            SchemeCode: body.SchemeCode || null,
            toSchemeCode: body.toSchemeCode || null,
            frequency: body.frequency || null,
            day: body.day || null,
            start_month: body.start_month || null,
            start_year: body.start_year || null,
            end_month: body.end_month || null,
            end_year: body.end_year || null,
            rta_amc_code: body.rta_amc_code || null,
            rta_sch_code: body.rta_sch_code || null,
            out_rta_sch_code: body.out_rta_sch_code || null,
            tx_vol_type: body.tx_vol_type || null,
            vol: body.vol || null,
        };
        const result = await (0, cart_handler_1.addInvestorCartData)(payload);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, result, "Cart added");
    }
    catch (error) {
        error_logger_1.default.write({ type: "addfundExploreCardData error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get(`/getAllInvestorCartData`, tokenMiddleWare, async (req, res) => {
    try {
        const query = req?.query?.data;
        let where = [];
        if (query && query !== undefined && query !== 'undefined' && query !== 'null') {
            const body = JSON.parse(req?.query.data);
            if (body?.InvestorId) {
                where.push({
                    // investor_id: body.InvestorId
                    user_id: body.user_id
                });
            }
            if (body?.AccountHolder) {
                where.push({
                    account_holding_id: body.AccountHolder
                });
            }
        }
        else {
            let findUser = await (0, user_handler_1.getUserByFindEmail)(req.user?.email);
            findUser = JSON.parse(JSON.stringify(findUser));
            // const investorsIDs = findUser.UserRiskProfile.map((item: any) => {
            //     return item.id
            //   })
            //   if (investorsIDs?.length > 0) {
            //     where.push({
            //       investor_id: {
            //         [Op.in]: investorsIDs
            //       }
            //     })
            //   }
            if (findUser?.UserRiskProfile) {
                where.push({
                    // investor_id: findUser?.UserRiskProfile?.id
                    user_id: findUser?.UserRiskProfile?.id
                });
            }
        }
        const result = await (0, cart_handler_1.getAllInvestorCartData)(where);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, result, "get Cart List");
    }
    catch (error) {
        error_logger_1.default.write({ type: "getAllInvestorCartData error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.delete(`/deleteCartItem/:id`, tokenMiddleWare, async (req, res) => {
    try {
        const { id } = req.params;
        const result = await (0, cart_handler_1.deleteInvestorCartItem)(id);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, result, "Cart Deleted");
    }
    catch (error) {
        error_logger_1.default.write({ type: "deleteCartItem error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post(`/deleteMultiCartItem`, tokenMiddleWare, async (req, res) => {
    try {
        const data = req.body;
        const result = await (0, cart_handler_1.deleteInvestorMultiCartItem)(data);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, result, "Cart Deleted");
    }
    catch (error) {
        error_logger_1.default.write({ type: "deleteCartItem error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get("/findCartDataCount", tokenMiddleWare, async (req, res) => {
    try {
        let user_id = req.user.id;
        let cartCount = await (0, cart_handler_1.findCartDataCount)(user_id);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, cartCount, "get Cart Count");
    }
    catch (error) {
        error_logger_1.default.write({ type: "findCartDataCount error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
module.exports = router;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getInvestorBank = exports.getAccountHolding = exports.addHolidingAccount = exports.getInvestor = void 0;
// services/getInvestor.ts
const queries_1 = require("../db/sql-queries/queries");
const sequelize_1 = require("sequelize");
const investor_account_holding_model_1 = require("../routes/investor/investor-account-holding.model");
const bank_master_model_1 = require("../routes/kyc-flow/bank-master-model");
const bank_account_detail_model_1 = require("../routes/kyc-flow/bank-account-detail-model");
const user_basic_detail_model_1 = require("../routes/kyc-flow/user_basic_detail-model");
const nominee_detail_model_1 = require("../routes/kyc-flow/nominee-detail-model");
const getInvestor = async (id) => {
    if (!id || id.trim() === "") {
        throw new Error("Investor id is required");
    }
    try {
        /*const query = getInvestorQuery();

        const results = await db.query(query.text, {
            replacements: { id },
            type: QueryTypes.SELECT,
        });

        console.log(`Found ${results.length} records for Investor: ${id}`);*/
        const results = await user_basic_detail_model_1.InvestorRegistration.findAll({
            where: {
                [sequelize_1.Op.and]: [
                    {
                        [sequelize_1.Op.or]: [
                            { id: id },
                            { group_leader_id: id }
                        ]
                    },
                    { isDelete: false }
                ]
            },
            include: [
                {
                    model: investor_account_holding_model_1.InvestorAccountHolding,
                    as: 'InvestorAccountHolding'
                },
                {
                    model: nominee_detail_model_1.NomineeDetail,
                    as: "NomineeDetails"
                }
            ]
        });
        return results;
    }
    catch (error) {
        console.error(`Error searching by Investor ${id}:`, error);
        throw new Error(`Failed to search by Investor: ${error.message}`);
    }
};
exports.getInvestor = getInvestor;
const addHolidingAccount = async (data) => {
    const result = "";
    try {
        const newAccountHolding = await investor_account_holding_model_1.InvestorAccountHolding.create({
            investor_id: data?.investor_id,
            first_investor_id: data?.first_investor_id,
            second_investor_id: data?.second_investor_id,
            third_investor_id: data?.third_investor_id,
            account_holding_type: data?.account_holding_type,
            CAN_Id: data?.CAN_Id,
        });
        return newAccountHolding;
    }
    catch (error) {
        console.error(`Error adding account holding :`, error);
        throw new Error(`Failed to add account holding: ${error.message}`);
    }
};
exports.addHolidingAccount = addHolidingAccount;
const getAccountHolding = async (id) => {
    if (!id || id.trim() === "") {
        throw new Error("Investor id is required");
    }
    try {
        const query = (0, queries_1.getAccountHoldingQuery)();
        const results = await queries_1.db.query(query.text, {
            replacements: { id },
            type: sequelize_1.QueryTypes.SELECT,
        });
        console.log(`Found ${results.length} records for Investor: ${id}`);
        return results;
    }
    catch (error) {
        console.error(`Error searching by Investor ${id}:`, error);
        throw new Error(`Failed to search by Investor: ${error.message}`);
    }
};
exports.getAccountHolding = getAccountHolding;
const getInvestorBank = async (id) => {
    try {
        const banks = await bank_account_detail_model_1.BankAccountDetail.findAll({
            where: {
                investor_id: id,
            },
            include: {
                model: bank_master_model_1.BankMaster,
                as: 'BankMaster',
            }
        });
        return banks;
    }
    catch (error) {
        console.error(`Error fetching banks for investor_id:`, error);
        throw new Error(`Failed to fetch banks by investor_id: ${error.message}`);
    }
};
exports.getInvestorBank = getInvestorBank;

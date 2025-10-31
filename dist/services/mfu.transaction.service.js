"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.transactionCallback = exports.createTransaction = void 0;
const environment_1 = __importDefault(require("../environment"));
const config_1 = __importDefault(require("../config/config"));
const mfu_transaction_model_1 = require("../routes/mfu/mfu-transaction.model");
const fs = require('fs');
const crypto = require('crypto');
const qs = require('qs');
const dotenv = require('dotenv');
const path = require('path');
dotenv.config({ path: path.join(__dirname, '../../.env') });
const config = config_1.default[environment_1.default];
const mfu = config.mfu;
const createTransaction = async (reqBody, investor_id, isin) => {
    try {
        console.log("Request Body :------", reqBody);
        const newTransaction = await mfu_transaction_model_1.MfuTransaction.create({
            txn_type: reqBody.txnType,
            ent_group_ref_no: reqBody.entGroupRefNo,
            order_mode: reqBody.orderMode,
            folio_txn_flag: reqBody.folioTxnFlag ?? null,
            folio_det_sec: reqBody.folioDetSec ?? null,
            can: reqBody.can ?? null,
            req_prnt_ent: reqBody.reqPrntEnt ?? null,
            ria_code: reqBody.riaCode ?? null,
            arn_code: reqBody.arnCode ?? null,
            sub_arn_code: reqBody.subArnCode ?? null,
            euin: reqBody.euin ?? null,
            euin_declaration: reqBody.euinDeclaration ?? null,
            sub_brok_code: reqBody.subBrokCode ?? null,
            branch_rm_int_code: reqBody.branchRMIntCode ?? null,
            tot_amt: reqBody.totAmt ?? null,
            sch_list: reqBody.schList ?? null,
            dp_sec_flag: reqBody.dpSecFlag ?? null,
            dp_sec: reqBody.dpSec ?? null,
            pay_sec_flag: reqBody.paySecFlag ?? null,
            pay_sec: reqBody.paySec ?? null,
            log_dtl: reqBody.logDtl ?? null,
            status: 'pending',
            investor_id: investor_id,
            isin: isin ?? null,
        });
        return newTransaction;
    }
    catch (error) {
        console.error("Error creating transaction:", JSON.stringify(error, null, 2));
        if (error.name === 'SequelizeValidationError') {
            console.error("Validation errors:", error.errors);
            throw new Error(error.errors.map((e) => e.message).join(', '));
        }
        throw new Error("Failed to create transaction.");
    }
};
exports.createTransaction = createTransaction;
const transactionCallback = async (resBody) => {
    try {
        // Choose a safe folder + file name
        const logsDir = path.join(process.cwd(), "logs");
        const filePath = path.join(logsDir, "transactions.txt");
        console.log(filePath);
        // Ensure the "logs" folder exists
        if (!fs.existsSync(logsDir)) {
            fs.mkdirSync(logsDir, { recursive: true });
        }
        // Your JSON body
        const dataToSave = JSON.stringify(resBody, null, 2);
        // Append with timestamp
        const logEntry = `[${new Date().toISOString()}]\n${dataToSave}\n\n`;
        // Return a promise for async handling
        return new Promise((resolve, reject) => {
            fs.appendFile(filePath, logEntry, (err) => {
                if (err) {
                    console.error("Error writing file:", err);
                    reject({ message: "sucess" });
                }
                else {
                    console.log("Data appended successfully:", filePath);
                    resolve({ message: "success" });
                }
            });
        });
    }
    catch (err) {
        console.error("Error saving transaction:", err);
        throw new Error("Error saving transaction");
    }
};
exports.transactionCallback = transactionCallback;

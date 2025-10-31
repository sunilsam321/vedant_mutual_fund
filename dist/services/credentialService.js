"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.getExternalCred = void 0;
const environment_1 = __importStar(require("../environment"));
const external_account_handler_1 = require("../routes/kyc-flow/external-account-handler");
const constant_1 = require("../utils/constant");
const getExternalCred = async (typeObj) => {
    try {
        let externalObj = {};
        if (environment_1.default == environment_1.env.production) {
            //console.log("In Production");
            externalObj = {
                external_source: typeObj.type,
                account_type: "LIVE",
            };
            if (typeObj.type === constant_1.ExternalEntity.CVLKRA) {
                externalObj.AES_KEY = "4c8c98585cfb425bb8ee3a003d535c8c";
                externalObj.API_KEY = "8b08a0c1489749bc8b99e12f7eb41dd9";
            }
        }
        else if (environment_1.default == environment_1.env.staging) {
            externalObj = {
                external_source: typeObj.type,
                account_type: "UAT",
            };
            if (typeObj.type === constant_1.ExternalEntity.CVLKRA) {
                externalObj.AES_KEY = "3qygPsdo4w9bv24H3bQmt4asOpI0dwf6";
                externalObj.API_KEY = "4299db2a694d4af68f838a65a8408af2";
            }
        }
        else {
            externalObj = {
                external_source: typeObj.type,
                account_type: "UAT",
            };
            if (typeObj.type === constant_1.ExternalEntity.CVLKRA) {
                externalObj.AES_KEY = "3qygPsdo4w9bv24H3bQmt4asOpI0dwf6";
                externalObj.API_KEY = "4299db2a694d4af68f838a65a8408af2";
            }
        }
        let findBseCred = await (0, external_account_handler_1.getExternalAccountByExternalSource)(externalObj);
        findBseCred = JSON.parse(JSON.stringify(findBseCred));
        if (!findBseCred) {
            throw new Error("External Credentials Not Found!");
        }
        // External_account_details.findOne({
        //     where: {
        //         external_source: external_sourceType,
        //         account_type: account_type,
        //     },
        // });
        return { ...findBseCred, externalObj };
    }
    catch (error) {
        console.log(error, "error");
        throw new Error(error);
    }
};
exports.getExternalCred = getExternalCred;

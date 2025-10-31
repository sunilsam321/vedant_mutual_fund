"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAccountHoldingQuery = exports.getInvestorQuery = exports.db = void 0;
const config_1 = __importDefault(require("../../config/config"));
const sequelize_1 = require("sequelize");
const environment_1 = __importDefault(require("../../environment"));
const config = config_1.default[environment_1.default];
exports.db = new sequelize_1.Sequelize({
    dialect: config.dialect,
    database: config.database,
    username: config.username,
    password: config.password,
    host: config.host,
    logging: false,
});
const getInvestorQuery = () => ({
    text: `
    SELECT *
    FROM "InvestorRegistration"
    WHERE id = :id OR group_leader_id = :id;
  `
});
exports.getInvestorQuery = getInvestorQuery;
const getAccountHoldingQuery = () => ({
    text: `select ir.*,ia.* from "InvestorRegistration" ir inner join "InvestorAccountHolding" ia on ia.first_investor_id=ir.id where ir.id=:id`
});
exports.getAccountHoldingQuery = getAccountHoldingQuery;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankAccountDetail = void 0;
const sequelize_1 = require("sequelize");
class BankAccountDetail extends sequelize_1.Model {
    static initModel(sequelize) {
        BankAccountDetail.init({
            id: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            investor_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            cancelled_cheque: {
                type: sequelize_1.DataTypes.STRING,
            },
            account_no: {
                type: sequelize_1.DataTypes.STRING,
            },
            bank_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            account_type: {
                type: sequelize_1.DataTypes.STRING,
            },
            ifsc: {
                type: sequelize_1.DataTypes.STRING,
            },
            micr: {
                type: sequelize_1.DataTypes.STRING,
            },
            branch: {
                type: sequelize_1.DataTypes.STRING,
            },
            bank_proof: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            createdAt: {
                type: sequelize_1.DataTypes.DATE,
            },
            updatedAt: {
                type: sequelize_1.DataTypes.DATE,
            },
        }, {
            sequelize,
            freezeTableName: true,
        });
        return BankAccountDetail;
    }
}
exports.BankAccountDetail = BankAccountDetail;

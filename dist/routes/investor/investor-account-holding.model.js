"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvestorAccountHolding = void 0;
const sequelize_1 = require("sequelize");
class InvestorAccountHolding extends sequelize_1.Model {
    static initModel(sequelize) {
        InvestorAccountHolding.init({
            id: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            investor_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            first_investor_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            second_investor_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            third_investor_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            account_holding_type: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            CAN_Id: {
                type: sequelize_1.DataTypes.STRING,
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
        return InvestorAccountHolding;
    }
}
exports.InvestorAccountHolding = InvestorAccountHolding;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvestorPortfolio = void 0;
const sequelize_1 = require("sequelize");
class InvestorPortfolio extends sequelize_1.Model {
    static initModel(sequelize) {
        InvestorPortfolio.init({
            id: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            investor_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            can_id: {
                type: sequelize_1.DataTypes.STRING,
            },
            scheme_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            folio_number: {
                type: sequelize_1.DataTypes.STRING,
            },
            units_available: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            invested_value: {
                type: sequelize_1.DataTypes.FLOAT,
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
        return InvestorPortfolio;
    }
}
exports.InvestorPortfolio = InvestorPortfolio;

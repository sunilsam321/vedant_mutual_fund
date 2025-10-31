"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemeHoldings = void 0;
const sequelize_1 = require("sequelize");
class SchemeHoldings extends sequelize_1.Model {
    static initModel(sequelize) {
        SchemeHoldings.init({
            Id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true
            },
            name: {
                type: sequelize_1.DataTypes.STRING
            },
            ticker: {
                type: sequelize_1.DataTypes.STRING
            },
            ISIN: {
                type: sequelize_1.DataTypes.STRING
            },
            holdingISIN: {
                type: sequelize_1.DataTypes.STRING
            },
            CUSIP: {
                type: sequelize_1.DataTypes.STRING
            },
            portfolio_weighting: {
                type: sequelize_1.DataTypes.FLOAT
            },
            position_market_value: {
                type: sequelize_1.DataTypes.FLOAT
            },
            shares: {
                type: sequelize_1.DataTypes.FLOAT
            },
            share_change: {
                type: sequelize_1.DataTypes.FLOAT
            },
            currency: {
                type: sequelize_1.DataTypes.STRING
            },
            country: {
                type: sequelize_1.DataTypes.STRING
            },
            maturity_date: {
                type: sequelize_1.DataTypes.STRING
            },
            coupon: {
                type: sequelize_1.DataTypes.STRING
            },
            sector: {
                type: sequelize_1.DataTypes.STRING
            },
            detail_holding_type: {
                type: sequelize_1.DataTypes.STRING
            },
            holding_type: {
                type: sequelize_1.DataTypes.STRING
            },
            payment_type: {
                type: sequelize_1.DataTypes.STRING
            },
            rule144A_eligible: {
                type: sequelize_1.DataTypes.STRING
            },
            alt_min_tax_eligible: {
                type: sequelize_1.DataTypes.STRING
            },
            secondary_sector: {
                type: sequelize_1.DataTypes.STRING
            },
            less_than_one_year_bond: {
                type: sequelize_1.DataTypes.STRING
            },
            less_than_92days_bond: {
                type: sequelize_1.DataTypes.STRING
            },
            first_bought_date: {
                type: sequelize_1.DataTypes.DATE
            },
            company_Id: {
                type: sequelize_1.DataTypes.STRING
            },
            note_effective_date: {
                type: sequelize_1.DataTypes.STRING
            },
            equity_profile_report_date: {
                type: sequelize_1.DataTypes.STRING
            },
            holding_local_name: {
                type: sequelize_1.DataTypes.STRING
            },
            as_on_date: {
                type: sequelize_1.DataTypes.DATE
            },
            credit_classification: {
                type: sequelize_1.DataTypes.STRING
            },
            createdBy: {
                type: sequelize_1.DataTypes.INTEGER
            },
            modifiedBy: {
                type: sequelize_1.DataTypes.INTEGER
            },
            createdAt: {
                type: sequelize_1.DataTypes.DATE
            },
            updatedAt: {
                type: sequelize_1.DataTypes.DATE
            }
        }, {
            sequelize
        });
        return SchemeHoldings;
    }
}
exports.SchemeHoldings = SchemeHoldings;

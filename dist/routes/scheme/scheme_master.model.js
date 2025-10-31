"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemeMaster = void 0;
const sequelize_1 = require("sequelize");
class SchemeMaster extends sequelize_1.Model {
    static initModel(sequelize) {
        SchemeMaster.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            amc_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            mstar_id: {
                type: sequelize_1.DataTypes.STRING,
            },
            schemeISIN: {
                type: sequelize_1.DataTypes.STRING,
                unique: true,
            },
            benchmark_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            name: {
                type: sequelize_1.DataTypes.STRING,
            },
            ms_fullname: {
                type: sequelize_1.DataTypes.STRING,
            },
            categoryid: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            subcategory_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            scheme_type: {
                type: sequelize_1.DataTypes.STRING,
            },
            option_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            div_option: {
                type: sequelize_1.DataTypes.STRING,
            },
            iscloseended: {
                type: sequelize_1.DataTypes.BOOLEAN,
            },
            ProductCode: {
                type: sequelize_1.DataTypes.STRING,
            },
            purchase_allowed: {
                type: sequelize_1.DataTypes.BOOLEAN,
            },
            redemption_allowed: {
                type: sequelize_1.DataTypes.BOOLEAN,
            },
            sip_flag: {
                type: sequelize_1.DataTypes.BOOLEAN,
            },
            stp_flag: {
                type: sequelize_1.DataTypes.BOOLEAN,
            },
            swp_flag: {
                type: sequelize_1.DataTypes.BOOLEAN,
            },
            switch_flag: {
                type: sequelize_1.DataTypes.BOOLEAN,
            },
            inception_date: {
                type: sequelize_1.DataTypes.DATE,
            },
            inception_age: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            net_expense_ratio: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            net_expense_ratio_dt: {
                type: sequelize_1.DataTypes.DATE,
            },
            riskLevel: {
                type: sequelize_1.DataTypes.STRING,
            },
            nfo_start_date: {
                type: sequelize_1.DataTypes.DATE,
            },
            nfo_end_date: {
                type: sequelize_1.DataTypes.DATE,
            },
            bse_amc_code: {
                type: sequelize_1.DataTypes.STRING,
            },
            bse_scheme_name: {
                type: sequelize_1.DataTypes.STRING,
            },
            overall_score: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            performance_score: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            safety_score: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            volatility_score: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            overall_rank: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            morningstar_rank: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            pe_ratio: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            pb_ratio: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            exit_load: {
                type: sequelize_1.DataTypes.STRING,
            },
            avgMarketCap: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            initial_lockup_period: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            noOfStocks: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            isETF: {
                type: sequelize_1.DataTypes.BOOLEAN,
            },
            createdBy: {
                type: sequelize_1.DataTypes.INTEGER,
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
            sequelize,
        });
        return SchemeMaster;
    }
}
exports.SchemeMaster = SchemeMaster;

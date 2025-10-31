"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvestorCart = void 0;
const sequelize_1 = require("sequelize");
class InvestorCart extends sequelize_1.Model {
    static initModel(sequelize) {
        InvestorCart.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            user_id: {
                type: sequelize_1.DataTypes.INTEGER
            },
            investor_id: {
                type: sequelize_1.DataTypes.INTEGER
            },
            account_holding_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            cart_type: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            trans_option: {
                type: sequelize_1.DataTypes.STRING,
            },
            duration: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            durationType: {
                type: sequelize_1.DataTypes.STRING,
            },
            scheme_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            to_scheme_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            SchemeCode: {
                type: sequelize_1.DataTypes.STRING,
            },
            toSchemeCode: {
                type: sequelize_1.DataTypes.STRING,
            },
            folio_number: {
                type: sequelize_1.DataTypes.STRING,
            },
            trans_amount: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            trans_units: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            trans_start_date: {
                type: sequelize_1.DataTypes.DATE,
            },
            trans_end_date: {
                type: sequelize_1.DataTypes.DATE,
            },
            trans_type: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            trans_months: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            redeem_type: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            cart_added_date: {
                type: sequelize_1.DataTypes.DATE,
                defaultValue: sequelize.literal("CURRENT_TIMESTAMP"),
            },
            mandate_code: {
                type: sequelize_1.DataTypes.STRING,
            },
            sip_exe_firstTrans: {
                type: sequelize_1.DataTypes.BOOLEAN,
            },
            createdBy: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            modifiedBy: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            createdAt: {
                type: sequelize_1.DataTypes.DATE,
            },
            updatedAt: {
                type: sequelize_1.DataTypes.DATE,
            },
            frequency: {
                type: sequelize_1.DataTypes.STRING
            },
            day: {
                type: sequelize_1.DataTypes.INTEGER
            },
            start_month: {
                type: sequelize_1.DataTypes.INTEGER
            },
            start_year: {
                type: sequelize_1.DataTypes.INTEGER
            },
            end_month: {
                type: sequelize_1.DataTypes.INTEGER
            },
            end_year: {
                type: sequelize_1.DataTypes.INTEGER
            },
            rta_amc_code: {
                type: sequelize_1.DataTypes.INTEGER
            },
            rta_sch_code: {
                type: sequelize_1.DataTypes.INTEGER
            },
            out_rta_sch_code: {
                type: sequelize_1.DataTypes.INTEGER
            },
            tx_vol_type: {
                type: sequelize_1.DataTypes.INTEGER
            },
            vol: {
                type: sequelize_1.DataTypes.INTEGER
            },
        }, {
            sequelize,
            freezeTableName: true,
        });
        return InvestorCart;
    }
}
exports.InvestorCart = InvestorCart;

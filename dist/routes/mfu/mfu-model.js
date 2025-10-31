"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReferenceNumber = exports.MfuSchemeTransaction = exports.MfuFundScheme = exports.MfuAccessToken = void 0;
const sequelize_1 = require("sequelize");
class MfuAccessToken extends sequelize_1.Model {
    static initModel(sequelize) {
        MfuAccessToken.init({
            id: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
            },
            access_token: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: false,
            },
            token_type: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: false,
            },
            expires_in: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
            },
            expires_at: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: false,
            },
            createdAt: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: false,
                defaultValue: sequelize_1.DataTypes.NOW,
            },
        }, {
            sequelize,
            tableName: 'mfu_access_tokens',
            timestamps: false,
        });
        return MfuAccessToken;
    }
}
exports.MfuAccessToken = MfuAccessToken;
//model for mfu scheme maser
class MfuFundScheme extends sequelize_1.Model {
    static initModel(sequelize) {
        MfuFundScheme.init({
            scheme_code: {
                type: sequelize_1.DataTypes.STRING(20),
                primaryKey: true,
            },
            fund_code: {
                type: sequelize_1.DataTypes.STRING(10),
                allowNull: true,
            },
            plan_name: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: false,
            },
            scheme_type: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
            },
            plan_type: {
                type: sequelize_1.DataTypes.STRING(10),
                allowNull: true,
            },
            plan_opt: {
                type: sequelize_1.DataTypes.STRING(20),
                allowNull: true,
            },
            div_opt: {
                type: sequelize_1.DataTypes.STRING(20),
                allowNull: true,
            },
            amfi_id: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
            },
            pri_isin: {
                type: sequelize_1.DataTypes.STRING(20),
                allowNull: true,
            },
            sec_isin: {
                type: sequelize_1.DataTypes.STRING(20),
                allowNull: true,
            },
            nfo_start: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
            },
            nfo_end: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
            },
            allot_date: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
            },
            reopen_date: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
            },
            maturity_date: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
            },
            entry_load: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
            },
            exit_load: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
            },
            pur_allowed: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
                validate: { isIn: [['Y', 'N']] },
            },
            nfo_allowed: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
                validate: { isIn: [['Y', 'N']] },
            },
            redeem_allowed: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
                validate: { isIn: [['Y', 'N']] },
            },
            sip_allowed: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
                validate: { isIn: [['Y', 'N']] },
            },
            switch_out_allowed: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
                validate: { isIn: [['Y', 'N']] },
            },
            switch_in_allowed: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
                validate: { isIn: [['Y', 'N']] },
            },
            stp_out_allowed: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
                validate: { isIn: [['Y', 'N']] },
            },
            stp_in_allowed: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
                validate: { isIn: [['Y', 'N']] },
            },
            swp_allowed: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
                validate: { isIn: [['Y', 'N']] },
            },
            demat_allowed: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
                validate: { isIn: [['Y', 'N']] },
            },
            catg_id: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
            },
            sub_catg_id: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
            },
            scheme_flag: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
            },
        }, {
            sequelize,
            tableName: 'mfu_fund_schemes',
            timestamps: false,
        });
        return MfuFundScheme;
    }
}
exports.MfuFundScheme = MfuFundScheme;
//scheme transaction modal
class MfuSchemeTransaction extends sequelize_1.Model {
    static initModel(sequelize) {
        MfuSchemeTransaction.init({
            id: {
                type: sequelize_1.DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true,
            },
            fund_code: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
            },
            scheme_code: {
                type: sequelize_1.DataTypes.STRING(20),
                allowNull: false,
            },
            txn_type: {
                type: sequelize_1.DataTypes.STRING(10),
                allowNull: true,
            },
            sys_freq: {
                type: sequelize_1.DataTypes.DECIMAL(10, 2),
                allowNull: true,
            },
            sys_freq_opt: {
                type: sequelize_1.DataTypes.STRING(20),
                allowNull: true,
            },
            sys_date: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
            },
            min_amt: {
                type: sequelize_1.DataTypes.DECIMAL(15, 2),
                allowNull: true,
            },
            max_amt: {
                type: sequelize_1.DataTypes.DECIMAL(15, 2),
                allowNull: true,
            },
            multiple_amt: {
                type: sequelize_1.DataTypes.DECIMAL(15, 2),
                allowNull: true,
            },
            min_units: {
                type: sequelize_1.DataTypes.DECIMAL(15, 6),
                allowNull: true,
            },
            multiple_units: {
                type: sequelize_1.DataTypes.DECIMAL(15, 6),
                allowNull: true,
            },
            min_inst: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
            },
            max_inst: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
            },
            sys_perpetual: {
                type: sequelize_1.DataTypes.CHAR(1),
                allowNull: true,
                validate: { isIn: [['Y', 'N']] },
            },
            min_cum_amt: {
                type: sequelize_1.DataTypes.DECIMAL(15, 2),
                allowNull: true,
            },
            start_date: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: true,
            },
            end_date: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: true,
            },
            created_at: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: false,
                defaultValue: sequelize_1.DataTypes.NOW,
            },
            updated_at: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: false,
                defaultValue: sequelize_1.DataTypes.NOW,
            },
        }, {
            sequelize,
            tableName: 'mfu_scheme_transactions',
            timestamps: false,
        });
        return MfuSchemeTransaction;
    }
}
exports.MfuSchemeTransaction = MfuSchemeTransaction;
//Reference No
class ReferenceNumber extends sequelize_1.Model {
    static initModel(sequelize) {
        ReferenceNumber.init({
            id: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
            },
            reference_no: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: false,
                unique: true,
            },
            sequence: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
            },
            createdAt: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: false,
                defaultValue: sequelize_1.DataTypes.NOW,
            },
        }, {
            sequelize,
            tableName: "reference_numbers",
            timestamps: true,
            updatedAt: false,
            createdAt: "createdAt",
        });
        return ReferenceNumber;
    }
}
exports.ReferenceNumber = ReferenceNumber;

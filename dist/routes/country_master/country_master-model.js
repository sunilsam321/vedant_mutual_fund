"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CountryMaster = void 0;
const sequelize_1 = require("sequelize");
class CountryMaster extends sequelize_1.Model {
    static initModel(sequelize) {
        CountryMaster.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true
            },
            name: {
                type: sequelize_1.DataTypes.STRING,
            },
            ansi_code: {
                type: sequelize_1.DataTypes.STRING,
            },
            bse_code: {
                type: sequelize_1.DataTypes.STRING,
            },
            kyc_code: {
                type: sequelize_1.DataTypes.STRING,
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
        }, {
            sequelize,
            freezeTableName: true,
        });
        return CountryMaster;
    }
}
exports.CountryMaster = CountryMaster;

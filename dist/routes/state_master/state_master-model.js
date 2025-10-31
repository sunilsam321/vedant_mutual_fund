"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StateMaster = void 0;
const sequelize_1 = require("sequelize");
class StateMaster extends sequelize_1.Model {
    static initModel(sequelize) {
        StateMaster.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true
            },
            country_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            name: {
                type: sequelize_1.DataTypes.STRING,
            },
            state_code: {
                type: sequelize_1.DataTypes.STRING,
            },
            bse_code: {
                type: sequelize_1.DataTypes.STRING,
            },
            kyc_code: {
                type: sequelize_1.DataTypes.STRING,
            },
            country_code: {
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
        return StateMaster;
    }
}
exports.StateMaster = StateMaster;

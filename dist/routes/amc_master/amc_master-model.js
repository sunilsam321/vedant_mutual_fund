"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AMCMaster = void 0;
const sequelize_1 = require("sequelize");
class AMCMaster extends sequelize_1.Model {
    static initModel(sequelize) {
        AMCMaster.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true
            },
            Name: {
                type: sequelize_1.DataTypes.STRING,
            },
            bseAMC: {
                type: sequelize_1.DataTypes.STRING,
            },
            AMCCode: {
                type: sequelize_1.DataTypes.STRING,
            },
            amc_logo: {
                type: sequelize_1.DataTypes.STRING,
            },
            amc_reg_name: {
                type: sequelize_1.DataTypes.STRING,
            },
            office_address: {
                type: sequelize_1.DataTypes.STRING,
            },
            city: {
                type: sequelize_1.DataTypes.STRING,
            },
            contact: {
                type: sequelize_1.DataTypes.BIGINT,
            },
            fax: {
                type: sequelize_1.DataTypes.STRING,
            },
            website: {
                type: sequelize_1.DataTypes.STRING,
            },
            amc_registrar: {
                type: sequelize_1.DataTypes.STRING,
            },
            isActive: {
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
        }, {
            sequelize,
            freezeTableName: true,
        });
        return AMCMaster;
    }
}
exports.AMCMaster = AMCMaster;

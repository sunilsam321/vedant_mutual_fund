"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ARNMaster = void 0;
const sequelize_1 = require("sequelize");
class ARNMaster extends sequelize_1.Model {
    static initModel(sequelize) {
        ARNMaster.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            ARNNo: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            holder_name: {
                type: sequelize_1.DataTypes.STRING(255),
            },
            EUIN: {
                type: sequelize_1.DataTypes.STRING(255),
            },
            RIA: {
                type: sequelize_1.DataTypes.STRING(255),
            },
            MFU: {
                type: sequelize_1.DataTypes.STRING(255),
            },
            isActive: {
                type: sequelize_1.DataTypes.BOOLEAN,
                defaultValue: true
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
        return ARNMaster;
    }
}
exports.ARNMaster = ARNMaster;

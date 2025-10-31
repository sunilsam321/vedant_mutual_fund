"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnnuaIincomeMaster = void 0;
const sequelize_1 = require("sequelize");
class AnnuaIincomeMaster extends sequelize_1.Model {
    static initModel(sequelize) {
        AnnuaIincomeMaster.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            income_range: {
                type: sequelize_1.DataTypes.STRING,
            },
            ai_code: {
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
        return AnnuaIincomeMaster;
    }
}
exports.AnnuaIincomeMaster = AnnuaIincomeMaster;

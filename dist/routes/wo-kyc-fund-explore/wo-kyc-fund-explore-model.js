"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WithoutKYCFundExplore = void 0;
const sequelize_1 = require("sequelize");
class WithoutKYCFundExplore extends sequelize_1.Model {
    static initModel(sequelize) {
        WithoutKYCFundExplore.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            scheme_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            schemeISIN: {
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
        return WithoutKYCFundExplore;
    }
}
exports.WithoutKYCFundExplore = WithoutKYCFundExplore;

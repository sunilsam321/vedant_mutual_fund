"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IncomeSource = void 0;
const sequelize_1 = require("sequelize");
class IncomeSource extends sequelize_1.Model {
    static initModel(sequelize) {
        IncomeSource.init({
            source_id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            source_name: {
                type: sequelize_1.DataTypes.STRING,
            },
            bse_code: {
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
        return IncomeSource;
    }
}
exports.IncomeSource = IncomeSource;

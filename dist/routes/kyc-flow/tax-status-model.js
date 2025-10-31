"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaxStatus = void 0;
const sequelize_1 = require("sequelize");
class TaxStatus extends sequelize_1.Model {
    static initModel(sequelize) {
        TaxStatus.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            code: {
                type: sequelize_1.DataTypes.STRING,
            },
            status: {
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
        return TaxStatus;
    }
}
exports.TaxStatus = TaxStatus;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemeCapitalInflow = void 0;
const sequelize_1 = require("sequelize");
class SchemeCapitalInflow extends sequelize_1.Model {
    static initModel(sequelize) {
        SchemeCapitalInflow.init({
            inflow_id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true
            },
            schemeISIN: {
                type: sequelize_1.DataTypes.STRING
            },
            capitalInflowAmount: {
                type: sequelize_1.DataTypes.FLOAT
            },
            asOnDate: {
                type: sequelize_1.DataTypes.DATE
            },
            createdBy: {
                type: sequelize_1.DataTypes.INTEGER
            },
            modifiedBy: {
                type: sequelize_1.DataTypes.INTEGER
            },
            createdAt: {
                type: sequelize_1.DataTypes.DATE
            },
            updatedAt: {
                type: sequelize_1.DataTypes.DATE
            }
        }, {
            sequelize
        });
        return SchemeCapitalInflow;
    }
}
exports.SchemeCapitalInflow = SchemeCapitalInflow;

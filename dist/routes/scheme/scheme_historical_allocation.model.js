"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemeHistoricalAllocation = void 0;
const sequelize_1 = require("sequelize");
class SchemeHistoricalAllocation extends sequelize_1.Model {
    static initModel(sequelize) {
        SchemeHistoricalAllocation.init({
            Id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true
            },
            isin: {
                type: sequelize_1.DataTypes.STRING
            },
            detail_holding_type: {
                type: sequelize_1.DataTypes.STRING
            },
            holding_percent: {
                type: sequelize_1.DataTypes.FLOAT
            },
            as_on_date: {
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
        return SchemeHistoricalAllocation;
    }
}
exports.SchemeHistoricalAllocation = SchemeHistoricalAllocation;

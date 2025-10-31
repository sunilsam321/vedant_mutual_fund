"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemeFundManagerHistory = void 0;
const sequelize_1 = require("sequelize");
class SchemeFundManagerHistory extends sequelize_1.Model {
    static initModel(sequelize) {
        SchemeFundManagerHistory.init({
            sf_history_id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true
            },
            scheme_isin: {
                type: sequelize_1.DataTypes.STRING
            },
            manager_id: {
                type: sequelize_1.DataTypes.INTEGER
            },
            start_date: {
                type: sequelize_1.DataTypes.STRING
            },
            end_date: {
                type: sequelize_1.DataTypes.STRING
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
        return SchemeFundManagerHistory;
    }
}
exports.SchemeFundManagerHistory = SchemeFundManagerHistory;

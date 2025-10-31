"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemeFundManager = void 0;
const sequelize_1 = require("sequelize");
class SchemeFundManager extends sequelize_1.Model {
    static initModel(sequelize) {
        SchemeFundManager.init({
            scheme_manager_id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true
            },
            mstar_id: {
                type: sequelize_1.DataTypes.STRING
            },
            scheme_isin: {
                type: sequelize_1.DataTypes.STRING
            },
            manager_id: {
                type: sequelize_1.DataTypes.INTEGER
            },
            manager_startdate: {
                type: sequelize_1.DataTypes.STRING
            },
            lead_manager: {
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
        return SchemeFundManager;
    }
}
exports.SchemeFundManager = SchemeFundManager;

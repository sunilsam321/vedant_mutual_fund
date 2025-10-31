"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemeFundManagers = void 0;
const sequelize_1 = require("sequelize");
class SchemeFundManagers extends sequelize_1.Model {
    static initModel(sequelize) {
        SchemeFundManagers.init({
            manager_id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true
            },
            scheme_isin: {
                type: sequelize_1.DataTypes.STRING
            },
            manager_name: {
                type: sequelize_1.DataTypes.STRING
            },
            manager_startdate: {
                type: sequelize_1.DataTypes.STRING
            },
            manager_biography: {
                type: sequelize_1.DataTypes.STRING
            },
            manager_education: {
                type: sequelize_1.DataTypes.STRING
            },
            manager_pic: {
                type: sequelize_1.DataTypes.STRING
            },
            manager_age: {
                type: sequelize_1.DataTypes.STRING
            },
            inxits_score: {
                type: sequelize_1.DataTypes.STRING
            },
            manager_exp: {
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
        return SchemeFundManagers;
    }
}
exports.SchemeFundManagers = SchemeFundManagers;

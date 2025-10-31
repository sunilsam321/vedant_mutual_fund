"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RiskCategory = void 0;
const sequelize_1 = require("sequelize");
class RiskCategory extends sequelize_1.Model {
    static initModel(sequelize) {
        RiskCategory.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            risk_type: {
                type: sequelize_1.DataTypes.STRING(255),
                allowNull: false
            },
            from_duration: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                defaultValue: 0
            },
            to_duration: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                defaultValue: 0
            },
            err_perc: {
                type: sequelize_1.DataTypes.FLOAT,
                allowNull: false,
                defaultValue: 0
            },
            from_score: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                defaultValue: 0
            },
            to_score: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                defaultValue: 0
            },
            risk_desc: {
                type: sequelize_1.DataTypes.STRING,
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
        return RiskCategory;
    }
}
exports.RiskCategory = RiskCategory;

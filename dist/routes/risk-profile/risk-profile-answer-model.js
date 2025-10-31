"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RiskProfileAnswer = void 0;
const sequelize_1 = require("sequelize");
class RiskProfileAnswer extends sequelize_1.Model {
    static initModel(sequelize) {
        RiskProfileAnswer.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            question_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            question_type: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            answer: {
                type: sequelize_1.DataTypes.STRING,
            },
            range_min: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            range_max: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            point: {
                type: sequelize_1.DataTypes.INTEGER,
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
        return RiskProfileAnswer;
    }
}
exports.RiskProfileAnswer = RiskProfileAnswer;

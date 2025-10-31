"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RiskProfileQuestion = void 0;
const sequelize_1 = require("sequelize");
class RiskProfileQuestion extends sequelize_1.Model {
    static initModel(sequelize) {
        RiskProfileQuestion.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            question: {
                type: sequelize_1.DataTypes.STRING(255),
            },
            question_type: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            seqNumber: {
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
        return RiskProfileQuestion;
    }
}
exports.RiskProfileQuestion = RiskProfileQuestion;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemeOverallRank = void 0;
const sequelize_1 = require("sequelize");
class SchemeOverallRank extends sequelize_1.Model {
    static initModel(sequelize) {
        SchemeOverallRank.init({
            rank_id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true
            },
            scheme_isin: {
                type: sequelize_1.DataTypes.STRING
            },
            performance_rank: {
                type: sequelize_1.DataTypes.FLOAT
            },
            performance_score: {
                type: sequelize_1.DataTypes.FLOAT
            },
            safety_rank: {
                type: sequelize_1.DataTypes.FLOAT
            },
            safety_score: {
                type: sequelize_1.DataTypes.FLOAT
            },
            volatility_rank: {
                type: sequelize_1.DataTypes.FLOAT
            },
            volatility_score: {
                type: sequelize_1.DataTypes.FLOAT
            },
            overall_rank: {
                type: sequelize_1.DataTypes.FLOAT
            },
            overall_score: {
                type: sequelize_1.DataTypes.FLOAT
            },
            addedOn: {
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
        return SchemeOverallRank;
    }
}
exports.SchemeOverallRank = SchemeOverallRank;

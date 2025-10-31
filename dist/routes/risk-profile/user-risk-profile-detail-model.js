"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRiskProfileDetail = void 0;
const sequelize_1 = require("sequelize");
class UserRiskProfileDetail extends sequelize_1.Model {
    static initModel(sequelize) {
        UserRiskProfileDetail.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            userId: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            queId: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            queType: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            selectedAnswer: {
                type: sequelize_1.DataTypes.STRING,
            },
            selectedTag: {
                type: sequelize_1.DataTypes.STRING,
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
        return UserRiskProfileDetail;
    }
}
exports.UserRiskProfileDetail = UserRiskProfileDetail;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRiskProfile = void 0;
const sequelize_1 = require("sequelize");
class UserRiskProfile extends sequelize_1.Model {
    static initModel(sequelize) {
        UserRiskProfile.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            userId: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            riskProfileId: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            totalPoints: {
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
        return UserRiskProfile;
    }
}
exports.UserRiskProfile = UserRiskProfile;

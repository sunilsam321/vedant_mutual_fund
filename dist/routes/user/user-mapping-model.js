"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserMapping = void 0;
const sequelize_1 = require("sequelize");
class UserMapping extends sequelize_1.Model {
    static initModel(sequelize) {
        UserMapping.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true
            },
            user_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            role_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            userType_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            ref_id: {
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
        return UserMapping;
    }
}
exports.UserMapping = UserMapping;

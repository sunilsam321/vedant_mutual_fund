"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserType = void 0;
const sequelize_1 = require("sequelize");
class UserType extends sequelize_1.Model {
    static initModel(sequelize) {
        UserType.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true
            },
            userType: {
                type: sequelize_1.DataTypes.STRING,
            },
            isActive: {
                type: sequelize_1.DataTypes.BOOLEAN,
                defaultValue: true
            },
            init_path: {
                type: sequelize_1.DataTypes.STRING,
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
        return UserType;
    }
}
exports.UserType = UserType;

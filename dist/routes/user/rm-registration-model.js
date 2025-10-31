"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RMRegistration = void 0;
const sequelize_1 = require("sequelize");
class RMRegistration extends sequelize_1.Model {
    static initModel(sequelize) {
        RMRegistration.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            Name: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: false,
            },
            email: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: false,
                validate: {
                    isEmail: true,
                },
            },
            mobile: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: false,
            },
            ARN: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
            },
            EUIN: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
            },
            isActive: {
                type: sequelize_1.DataTypes.BOOLEAN,
                defaultValue: true,
            },
            isDelete: {
                type: sequelize_1.DataTypes.BOOLEAN,
                defaultValue: false,
            },
            created_by: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            modified_by: {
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
        return RMRegistration;
    }
}
exports.RMRegistration = RMRegistration;

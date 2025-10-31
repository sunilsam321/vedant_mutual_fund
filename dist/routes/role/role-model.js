"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Role = void 0;
const sequelize_1 = require("sequelize");
class Role extends sequelize_1.Model {
    static initModel(sequelize) {
        Role.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            userTypeId: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
            },
            roleName: {
                type: sequelize_1.DataTypes.STRING(255),
                allowNull: false,
                unique: true,
            },
            permission: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: true,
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
        return Role;
    }
}
exports.Role = Role;

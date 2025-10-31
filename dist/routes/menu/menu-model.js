"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Menu = void 0;
const sequelize_1 = require("sequelize");
class Menu extends sequelize_1.Model {
    static initModel(sequelize) {
        Menu.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                allowNull: false,
                unique: true
            },
            parentID: {
                type: sequelize_1.DataTypes.INTEGER,
                defaultValue: null,
            },
            title: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: false,
            },
            link: {
                type: sequelize_1.DataTypes.STRING,
                defaultValue: null,
            },
            icon: {
                type: sequelize_1.DataTypes.STRING,
                defaultValue: null,
            },
            isActive: {
                type: sequelize_1.DataTypes.BOOLEAN,
                defaultValue: null,
            },
            createdBy: {
                type: sequelize_1.DataTypes.INTEGER
            },
            modifiedBy: {
                type: sequelize_1.DataTypes.INTEGER
            },
            sequenceNumber: {
                type: sequelize_1.DataTypes.SMALLINT,
                defaultValue: null,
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
        return Menu;
    }
}
exports.Menu = Menu;

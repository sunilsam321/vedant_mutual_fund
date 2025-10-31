"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BackOfficeRegistration = void 0;
const sequelize_1 = require("sequelize");
class BackOfficeRegistration extends sequelize_1.Model {
    static initModel(sequelize) {
        BackOfficeRegistration.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true
            },
            Name: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: false
            },
            email: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: false,
                validate: {
                    isEmail: true
                }
            },
            mobile: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: false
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
        return BackOfficeRegistration;
    }
}
exports.BackOfficeRegistration = BackOfficeRegistration;

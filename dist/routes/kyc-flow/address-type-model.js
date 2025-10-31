"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddressType = void 0;
const sequelize_1 = require("sequelize");
class AddressType extends sequelize_1.Model {
    static initModel(sequelize) {
        AddressType.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            at_code: {
                type: sequelize_1.DataTypes.STRING,
            },
            address_type: {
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
        return AddressType;
    }
}
exports.AddressType = AddressType;

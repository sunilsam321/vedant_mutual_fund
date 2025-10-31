"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KYCPincode = void 0;
const sequelize_1 = require("sequelize");
class KYCPincode extends sequelize_1.Model {
    static initModel(sequelize) {
        KYCPincode.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            pincode: {
                type: sequelize_1.DataTypes.STRING,
            },
            city_name: {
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
        return KYCPincode;
    }
}
exports.KYCPincode = KYCPincode;

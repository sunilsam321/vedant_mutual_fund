"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OtpDetail = void 0;
const sequelize_1 = require("sequelize");
class OtpDetail extends sequelize_1.Model {
    static initModel(sequelize) {
        OtpDetail.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            userId: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            email: {
                type: sequelize_1.DataTypes.STRING,
            },
            mobile: {
                type: sequelize_1.DataTypes.STRING,
            },
            kyc_email_otp: {
                type: sequelize_1.DataTypes.STRING,
            },
            kyc_mobile_otp: {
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
        return OtpDetail;
    }
}
exports.OtpDetail = OtpDetail;

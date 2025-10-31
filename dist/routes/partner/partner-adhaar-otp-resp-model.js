"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PartnerAadhaarOtpResDtl = void 0;
const sequelize_1 = require("sequelize");
class PartnerAadhaarOtpResDtl extends sequelize_1.Model {
    static initModel(sequelize) {
        PartnerAadhaarOtpResDtl.init({
            resId: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                field: 'res_id',
            },
            mobile: {
                type: sequelize_1.DataTypes.STRING(15),
                allowNull: false,
            },
            aadhaar: {
                type: sequelize_1.DataTypes.STRING(20),
                allowNull: false,
            },
            otp: {
                type: sequelize_1.DataTypes.STRING(10),
                allowNull: false,
            },
            refId: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: false,
                field: 'ref_id',
            },
            responseData: {
                type: sequelize_1.DataTypes.JSONB,
                allowNull: false,
                field: 'response_data',
            },
            createdAt: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: false,
                defaultValue: sequelize_1.DataTypes.NOW,
                field: 'created_at',
            },
        }, {
            sequelize,
            tableName: 'partner_aadhaar_otp_res_dtl',
            timestamps: false,
        });
        return PartnerAadhaarOtpResDtl;
    }
}
exports.PartnerAadhaarOtpResDtl = PartnerAadhaarOtpResDtl;

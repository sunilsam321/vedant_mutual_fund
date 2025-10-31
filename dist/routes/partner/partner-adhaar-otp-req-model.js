"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PartnerAadhaarOtpReqDtl = void 0;
const sequelize_1 = require("sequelize");
class PartnerAadhaarOtpReqDtl extends sequelize_1.Model {
    static initModel(sequelize) {
        PartnerAadhaarOtpReqDtl.init({
            reqId: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                field: 'req_id',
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
            createdAt: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: false,
                defaultValue: sequelize_1.DataTypes.NOW,
                field: 'created_at',
            },
        }, {
            sequelize,
            tableName: 'partner_aadhaar_otp_req_dtl',
            timestamps: false,
        });
        return PartnerAadhaarOtpReqDtl;
    }
}
exports.PartnerAadhaarOtpReqDtl = PartnerAadhaarOtpReqDtl;

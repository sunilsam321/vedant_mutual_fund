"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PartnerAdhaarResDtl = void 0;
const sequelize_1 = require("sequelize");
class PartnerAdhaarResDtl extends sequelize_1.Model {
    static initModel(sequelize) {
        PartnerAdhaarResDtl.init({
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
            tableName: 'partner_adhaar_res_dtl',
            timestamps: false,
        });
        return PartnerAdhaarResDtl;
    }
}
exports.PartnerAdhaarResDtl = PartnerAdhaarResDtl;

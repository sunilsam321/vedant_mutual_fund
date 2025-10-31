"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PartnerAdhaarReqDtl = void 0;
const sequelize_1 = require("sequelize");
class PartnerAdhaarReqDtl extends sequelize_1.Model {
    static initModel(sequelize) {
        PartnerAdhaarReqDtl.init({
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
            adhaar: {
                type: sequelize_1.DataTypes.STRING(20),
                allowNull: false,
            },
            createdAt: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: false,
                defaultValue: sequelize_1.DataTypes.NOW,
                field: 'created_at',
            },
        }, {
            sequelize,
            tableName: 'partner_adhaar_req_dtl',
            timestamps: false,
        });
        return PartnerAdhaarReqDtl;
    }
}
exports.PartnerAdhaarReqDtl = PartnerAdhaarReqDtl;

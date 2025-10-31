"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OtpLog = void 0;
const sequelize_1 = require("sequelize");
class OtpLog extends sequelize_1.Model {
    static initModel(sequelize) {
        OtpLog.init({
            otpId: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                field: 'otp_id',
            },
            userId: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                field: 'user_id',
            },
            mobile: {
                type: sequelize_1.DataTypes.STRING(10),
                allowNull: false,
                validate: {
                    len: [10, 10],
                }
            },
            email: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: true,
                validate: {
                    isEmail: true,
                }
            },
            otp: {
                type: sequelize_1.DataTypes.STRING(6),
                allowNull: false,
                validate: {
                    len: [6, 6],
                }
            },
            purpose: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: false,
            },
            expiresAt: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: false,
                field: 'expires_at',
                defaultValue: sequelize_1.DataTypes.NOW,
            },
            verifiedAt: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: true,
                field: 'verified_at',
            },
            attempts: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                defaultValue: 0,
            },
            isUsed: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                field: 'is_used',
                defaultValue: 0,
            },
            status: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                defaultValue: 1,
            },
            createdAt: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: false,
                field: 'created_at',
                defaultValue: sequelize_1.DataTypes.NOW,
            },
            updatedAt: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: true,
                field: 'updated_at',
            },
        }, {
            sequelize,
            tableName: 'otp_logs',
            timestamps: false,
        });
        return OtpLog;
    }
}
exports.OtpLog = OtpLog;

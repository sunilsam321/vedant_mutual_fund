"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AadhaarVerification = void 0;
const sequelize_1 = require("sequelize");
class AadhaarVerification extends sequelize_1.Model {
    static initModel(sequelize) {
        AadhaarVerification.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                autoIncrement: true,
                primaryKey: true,
            },
            aadhaarNumber: {
                type: sequelize_1.DataTypes.CHAR(12),
                allowNull: false,
                unique: true,
                field: 'aadhaar_number',
            },
            name: sequelize_1.DataTypes.STRING(100),
            dateOfBirth: {
                type: sequelize_1.DataTypes.DATEONLY,
                field: 'date_of_birth',
            },
            gender: {
                type: sequelize_1.DataTypes.ENUM('Male', 'Female', 'Transgender'),
                allowNull: true,
            },
            isVerified: {
                type: sequelize_1.DataTypes.BOOLEAN,
                allowNull: false,
                defaultValue: false,
                field: 'is_verified',
            },
            verificationMethod: {
                type: sequelize_1.DataTypes.ENUM('OTP', 'Biometric', 'Demographic', 'Offline XML', 'QR Code'),
                allowNull: true,
                defaultValue: 'OTP',
                field: 'verification_method',
            },
            verificationStatus: {
                type: sequelize_1.DataTypes.ENUM('Pending', 'Verified', 'Failed'),
                allowNull: true,
                defaultValue: 'Pending',
                field: 'verification_status',
            },
            verificationTimestamp: {
                type: sequelize_1.DataTypes.DATE,
                field: 'verification_timestamp',
            },
            verificationAttempts: {
                type: sequelize_1.DataTypes.INTEGER,
                defaultValue: 0,
                field: 'verification_attempts',
            },
            verifiedBy: {
                type: sequelize_1.DataTypes.STRING(100),
                field: 'verified_by',
            },
            verificationReferenceId: {
                type: sequelize_1.DataTypes.STRING(255),
                field: 'verification_reference_id',
            },
            requestIp: {
                type: sequelize_1.DataTypes.STRING(45),
                field: 'request_ip',
            },
            userAgent: {
                type: sequelize_1.DataTypes.TEXT,
                field: 'user_agent',
            },
            xmlFilePath: {
                type: sequelize_1.DataTypes.STRING(255),
                field: 'xml_file_path',
            },
            qrCodeData: {
                type: sequelize_1.DataTypes.TEXT,
                field: 'qr_code_data',
            },
            recordStatus: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                field: 'record_status',
            },
            createdBy: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
                field: 'created_by',
            },
            createdAt: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: false,
                defaultValue: sequelize_1.DataTypes.NOW,
                field: 'created_at',
            },
            updatedBy: {
                type: sequelize_1.DataTypes.INTEGER,
                field: 'updated_by',
            },
            updatedAt: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: false,
                defaultValue: sequelize_1.DataTypes.NOW,
                field: 'updated_at',
            },
            // Additional address & other fields
            mobile: {
                type: sequelize_1.DataTypes.STRING(20),
                allowNull: true,
            },
            refId: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: true,
                field: 'ref_id',
            },
            status: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: true,
            },
            country: sequelize_1.DataTypes.STRING(50),
            district: sequelize_1.DataTypes.STRING(50),
            house: sequelize_1.DataTypes.STRING(100),
            landmark: sequelize_1.DataTypes.STRING(100),
            pincode: sequelize_1.DataTypes.STRING(10),
            postOffice: {
                type: sequelize_1.DataTypes.STRING(50),
                field: 'post_office',
            },
            state: sequelize_1.DataTypes.STRING(50),
            street: sequelize_1.DataTypes.STRING(100),
            subDistrict: {
                type: sequelize_1.DataTypes.STRING(50),
                field: 'sub_district',
            },
            village: sequelize_1.DataTypes.STRING(50),
            locality: sequelize_1.DataTypes.STRING(100),
            yearOfBirth: {
                type: sequelize_1.DataTypes.STRING(10),
                field: 'year_of_birth',
            },
            mobileHash: {
                type: sequelize_1.DataTypes.STRING(100),
                field: 'mobile_hash',
            },
            photoLink: {
                type: sequelize_1.DataTypes.STRING(200),
                field: 'photo_link',
            },
            shareCode: {
                type: sequelize_1.DataTypes.STRING(50),
                field: 'share_code',
            },
            xmlFile: {
                type: sequelize_1.DataTypes.TEXT,
                field: 'xml_file',
            },
            message: {
                type: sequelize_1.DataTypes.STRING,
                field: 'message',
            },
            careOf: {
                type: sequelize_1.DataTypes.STRING,
                field: 'care_of',
            },
            fullAddress: {
                type: sequelize_1.DataTypes.TEXT,
                field: 'full_address',
            },
        }, {
            sequelize,
            tableName: 'partner_aadhaar_verifications',
            timestamps: false,
        });
        return AadhaarVerification;
    }
}
exports.AadhaarVerification = AadhaarVerification;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRegistration = void 0;
const sequelize_1 = require("sequelize");
class UserRegistration extends sequelize_1.Model {
    static initModel(sequelize) {
        UserRegistration.init({
            regId: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                field: "reg_id",
            },
            userType: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                field: "user_type",
                comment: "1-Partner, 2-Investor",
            },
            mobile: {
                type: sequelize_1.DataTypes.STRING(10),
                allowNull: true,
            },
            mobileVerified: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                field: "mobile_verified",
            },
            mobileVerifiedAt: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: true,
                field: "mobile_verified_at",
            },
            aadhaar: {
                type: sequelize_1.DataTypes.STRING(12),
                allowNull: true,
            },
            aadhaarVerified: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                field: "aadhaar_verified",
            },
            aadhaarVerifiedAt: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: true,
                field: "aadhaar_verified_at",
            },
            pan: {
                type: sequelize_1.DataTypes.STRING(10),
                allowNull: true,
            },
            panVerified: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                field: "pan_verified",
            },
            panVerifiedAt: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: true,
                field: "pan_verified_at",
            },
            bankAcNo: {
                type: sequelize_1.DataTypes.STRING(20),
                allowNull: true,
                field: "bank_ac_no",
            },
            bankAcIfsc: {
                type: sequelize_1.DataTypes.STRING(20),
                allowNull: true,
                field: "bank_ac_ifsc",
            },
            bankAcNameInBank: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: true,
                field: "bank_ac_name_in_bank",
            },
            bankAcNoVerified: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                field: "bank_ac_no_verified",
            },
            bankAcNoVerifiedAt: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: true,
                field: "bank_ac_no_verified_at",
            },
            nism: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: true,
            },
            nismVerified: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                field: "nism_verified",
            },
            nismVerifiedAt: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: true,
                field: "nism_verified_at",
            },
            email: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: true,
            },
            emailVerified: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                field: "email_verified",
            },
            emailVerifiedAt: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: true,
                field: "email_verified_at",
            },
            agreement: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: true,
            },
            agreementSigned: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                field: "agreement_signed",
            },
            agreementSignedAt: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: true,
                field: "agreement_signed_at",
            },
            nomineeName: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: true,
                field: "nominee_name",
            },
            nomineeRelation: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                field: "nominee_relation",
            },
            nomineeType: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                field: "nominee_type",
            },
            nomineeDob: {
                type: sequelize_1.DataTypes.DATEONLY,
                allowNull: true,
                field: "nominee_dob",
            },
            nomineePan: {
                type: sequelize_1.DataTypes.STRING(10),
                allowNull: true,
                field: "nominee_pan",
            },
            nomineeCreatedAt: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: true,
                field: "nominee_created_at",
            },
            userCreated: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                field: "user_created",
            },
            userId: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                field: "user_id",
            },
            userCreatedAt: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: true,
                field: "user_created_at",
            },
            adhaarName: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
                field: "adhaar_name",
            },
            adhaarDob: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
                field: "adhaar_dob",
            },
            adhaarAddress: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
                field: "adhaar_address",
            },
            rm_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
                field: "rm_id",
            },
            arn_no: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
                field: "arn_no",
            },
            euin_no: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
                field: "euin_no",
            },
            is_delete: {
                type: sequelize_1.DataTypes.BOOLEAN,
                allowNull: true,
                field: "is_delete",
            },
        }, {
            sequelize,
            tableName: "user_registrations",
            timestamps: false,
        });
        return UserRegistration;
    }
}
exports.UserRegistration = UserRegistration;

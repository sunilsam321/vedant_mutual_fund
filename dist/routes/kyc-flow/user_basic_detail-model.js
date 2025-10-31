"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvestorRegistration = void 0;
const sequelize_1 = require("sequelize");
class InvestorRegistration extends sequelize_1.Model {
    static initModel(sequelize) {
        InvestorRegistration.init({
            id: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            user_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            group_leader_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            name: {
                type: sequelize_1.DataTypes.STRING,
            },
            annualFund: {
                type: sequelize_1.DataTypes.STRING,
            },
            fathers_name: {
                type: sequelize_1.DataTypes.STRING,
            },
            father_relation: {
                type: sequelize_1.DataTypes.STRING,
            },
            father_title: {
                type: sequelize_1.DataTypes.STRING,
            },
            dob: {
                type: sequelize_1.DataTypes.DATEONLY,
            },
            pan_no: {
                type: sequelize_1.DataTypes.STRING,
            },
            pan_doc: {
                type: sequelize_1.DataTypes.STRING,
            },
            gender: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            marital_status: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            mothers_name: {
                type: sequelize_1.DataTypes.STRING,
            },
            isKYCDone: {
                type: sequelize_1.DataTypes.BOOLEAN,
            },
            member_type: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            risk_category_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            signzy_kyc_id: {
                type: sequelize_1.DataTypes.STRING,
            },
            signzy_user_name: {
                type: sequelize_1.DataTypes.STRING,
            },
            last_kyc_step: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            is_kyc_complete: {
                type: sequelize_1.DataTypes.BOOLEAN,
                defaultValue: false,
            },
            is_CAN_registered: {
                type: sequelize_1.DataTypes.BOOLEAN,
                defaultValue: false,
            },
            reg_email: {
                type: sequelize_1.DataTypes.STRING,
            },
            email_relation: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            reg_mobile: {
                type: sequelize_1.DataTypes.STRING,
            },
            mobile_relation: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            tax_status: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            guardian_pan_no: {
                type: sequelize_1.DataTypes.STRING,
            },
            guardian_name: {
                type: sequelize_1.DataTypes.STRING,
            },
            guardian_dob: {
                type: sequelize_1.DataTypes.DATEONLY,
            },
            relationship_primary: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            relationship_proof: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            guardian_mobile: {
                type: sequelize_1.DataTypes.STRING,
            },
            guardian_mobile_relation: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            guardian_email: {
                type: sequelize_1.DataTypes.STRING,
            },
            guardian_email_relation: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            relationship_proof_document: {
                type: sequelize_1.DataTypes.STRING,
            },
            user_type: {
                type: sequelize_1.DataTypes.STRING,
            },
            poiConsent: {
                type: sequelize_1.DataTypes.BOOLEAN,
                defaultValue: false,
            },
            partner_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            rm_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            isDelete: {
                type: sequelize_1.DataTypes.BOOLEAN,
                defaultValue: false,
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
        return InvestorRegistration;
    }
}
exports.InvestorRegistration = InvestorRegistration;

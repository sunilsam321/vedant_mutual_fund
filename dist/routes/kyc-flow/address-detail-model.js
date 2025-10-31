"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddressDetail = void 0;
const sequelize_1 = require("sequelize");
class AddressDetail extends sequelize_1.Model {
    static initModel(sequelize) {
        AddressDetail.init({
            id: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            investor_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            doc_no: {
                type: sequelize_1.DataTypes.STRING,
            },
            doc_holder_name: {
                type: sequelize_1.DataTypes.STRING,
            },
            address_proof_type: {
                type: sequelize_1.DataTypes.STRING,
            },
            address_front_doc: {
                type: sequelize_1.DataTypes.STRING,
            },
            address_back_doc: {
                type: sequelize_1.DataTypes.STRING,
            },
            address1: {
                type: sequelize_1.DataTypes.STRING,
            },
            address2: {
                type: sequelize_1.DataTypes.STRING,
            },
            address_type: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            pincode: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            district: {
                type: sequelize_1.DataTypes.STRING,
            },
            city: {
                type: sequelize_1.DataTypes.STRING,
            },
            state_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            country_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            poaConsent: {
                type: sequelize_1.DataTypes.BOOLEAN,
                defaultValue: false
            },
            corr_doc_no: {
                type: sequelize_1.DataTypes.STRING,
            },
            corr_address1: {
                type: sequelize_1.DataTypes.STRING,
            },
            corr_address2: {
                type: sequelize_1.DataTypes.STRING,
            },
            corr_address_type: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            corr_district: {
                type: sequelize_1.DataTypes.STRING,
            },
            corr_city: {
                type: sequelize_1.DataTypes.STRING,
            },
            corr_state_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            corr_pincode: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            corr_country_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            corr_aadhaar_back_doc: {
                type: sequelize_1.DataTypes.STRING,
            },
            corr_aadhaar_front_doc: {
                type: sequelize_1.DataTypes.STRING,
            },
            same_as_permanent: {
                type: sequelize_1.DataTypes.BOOLEAN,
                defaultValue: true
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
        return AddressDetail;
    }
}
exports.AddressDetail = AddressDetail;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NomineeDetail = void 0;
const sequelize_1 = require("sequelize");
class NomineeDetail extends sequelize_1.Model {
    static initModel(sequelize) {
        NomineeDetail.init({
            id: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            investor_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            nominee_name: {
                type: sequelize_1.DataTypes.STRING,
            },
            nominee_DOB: {
                type: sequelize_1.DataTypes.DATEONLY,
            },
            nominee_Type: {
                type: sequelize_1.DataTypes.STRING,
            },
            relation: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            mobile_number: {
                type: sequelize_1.DataTypes.STRING,
            },
            email_address: {
                type: sequelize_1.DataTypes.STRING,
            },
            percentage_allocation: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            guardian_name: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
            },
            guardian_PAN: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
            },
            guardian_DOB: {
                type: sequelize_1.DataTypes.DATEONLY,
                allowNull: true,
            },
            guardian_relationship: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
            },
            guardian_mobile: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
            },
            guardian_email: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
            },
            country: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            state: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            identity_type: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            identity_number: {
                type: sequelize_1.DataTypes.STRING,
            },
            city: {
                type: sequelize_1.DataTypes.STRING,
            },
            pin_code: {
                type: sequelize_1.DataTypes.STRING,
            },
            address_line_1: {
                type: sequelize_1.DataTypes.STRING,
            },
            address_line_2: {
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
        return NomineeDetail;
    }
}
exports.NomineeDetail = NomineeDetail;

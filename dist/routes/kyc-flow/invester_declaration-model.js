"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvestorDeclaration = void 0;
const sequelize_1 = require("sequelize");
class InvestorDeclaration extends sequelize_1.Model {
    static initModel(sequelize) {
        InvestorDeclaration.init({
            id: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            investor_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            is_indian_citizen: {
                type: sequelize_1.DataTypes.STRING,
            },
            is_politically_exposed: {
                type: sequelize_1.DataTypes.STRING,
            },
            is_indian_taxpayer: {
                type: sequelize_1.DataTypes.STRING,
            },
            is_related_to_pep: {
                type: sequelize_1.DataTypes.STRING,
            },
            occupation: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            income_source_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            salary_slab_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            COB: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
            },
            POB: {
                type: sequelize_1.DataTypes.STRING,
            },
            citizenship_country: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
            },
            foreign_address: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
            },
            foreign_pincode: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
            },
            foreign_city: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
            },
            foreign_district: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
            },
            foreign_state: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
            },
            foreign_country: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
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
        return InvestorDeclaration;
    }
}
exports.InvestorDeclaration = InvestorDeclaration;

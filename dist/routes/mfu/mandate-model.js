"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Mandate = void 0;
const sequelize_1 = require("sequelize");
class Mandate extends sequelize_1.Model {
    static initModel(sequelize) {
        Mandate.init({
            id: {
                type: sequelize_1.DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true,
            },
            investor_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
            },
            can_id: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: false,
            },
            mandate_type: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: false,
            },
            mmrn: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: false,
            },
            prn: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
            },
            unique_refno: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: false,
            },
            reg_mode: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: false,
            },
            acc_no: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: false,
            },
            acc_type: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: false,
            },
            bank_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
            },
            ifsc: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: false,
            },
            micr: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: false,
            },
            max_amt: {
                type: sequelize_1.DataTypes.FLOAT,
                allowNull: false,
            },
            start_date: {
                type: sequelize_1.DataTypes.DATEONLY,
                allowNull: false,
            },
            end_date: {
                type: sequelize_1.DataTypes.DATEONLY,
                allowNull: false,
            },
            mandate_status: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
            },
            mmrnaggrstatus: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
            },
            mmrnregstatus: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
            },
            createdAt: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: false,
                defaultValue: sequelize_1.DataTypes.NOW,
            }
        }, {
            sequelize,
            tableName: 'investor_mandates',
            timestamps: false,
        });
        return Mandate;
    }
}
exports.Mandate = Mandate;

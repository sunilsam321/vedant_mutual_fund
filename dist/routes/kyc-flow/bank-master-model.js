"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankMaster = void 0;
const sequelize_1 = require("sequelize");
class BankMaster extends sequelize_1.Model {
    static initModel(sequelize) {
        BankMaster.init({
            id: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            bank_name: {
                type: sequelize_1.DataTypes.STRING,
            },
            mfu_bk_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            net_banking_pz: {
                type: sequelize_1.DataTypes.BOOLEAN,
                defaultValue: false,
            },
            db_card_pz: {
                type: sequelize_1.DataTypes.BOOLEAN,
                defaultValue: false,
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
        return BankMaster;
    }
}
exports.BankMaster = BankMaster;

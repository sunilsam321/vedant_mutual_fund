"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BankProof = void 0;
const sequelize_1 = require("sequelize");
class BankProof extends sequelize_1.Model {
    static initModel(sequelize) {
        BankProof.init({
            id: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            mfu_code: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: false,
            },
            bank_proof: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: false,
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
        return BankProof;
    }
}
exports.BankProof = BankProof;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TestingMfuCanMaster = void 0;
const sequelize_1 = require("sequelize");
class TestingMfuCanMaster extends sequelize_1.Model {
    static initModel(sequelize) {
        TestingMfuCanMaster.init({
            mfuCanMstId: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                field: 'mfuCanMstId',
            },
            canId: {
                type: sequelize_1.DataTypes.STRING(255),
                allowNull: true,
                field: 'canId',
            },
            bankId: {
                type: sequelize_1.DataTypes.STRING(255),
                allowNull: true,
                field: 'bankId',
            },
            bankName: {
                type: sequelize_1.DataTypes.STRING(255),
                allowNull: true,
                field: 'bankName',
            },
            micr: {
                type: sequelize_1.DataTypes.STRING(255),
                allowNull: true,
                field: 'micr',
            },
            ifsc: {
                type: sequelize_1.DataTypes.STRING(255),
                allowNull: true,
                field: 'ifsc',
            },
            accNumber: {
                type: sequelize_1.DataTypes.STRING(255),
                allowNull: true,
                field: 'accNumber',
            },
            accType: {
                type: sequelize_1.DataTypes.STRING(255),
                allowNull: true,
                field: 'accType',
            },
            SupportForePayEezz: {
                type: sequelize_1.DataTypes.STRING(255),
                allowNull: true,
                field: 'SupportForePayEezz',
            },
        }, {
            sequelize,
            tableName: 'testing_mfu_can_master',
            timestamps: false,
        });
        return TestingMfuCanMaster;
    }
}
exports.TestingMfuCanMaster = TestingMfuCanMaster;

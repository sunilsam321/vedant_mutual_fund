"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CanRegisterResponse = void 0;
const sequelize_1 = require("sequelize");
class CanRegisterResponse extends sequelize_1.Model {
    static initModel(sequelize) {
        CanRegisterResponse.init({
            id: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                field: 'id',
            },
            investor_id: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: false,
                autoIncrement: false,
                field: 'investor_id',
            },
            rawResponse: {
                type: sequelize_1.DataTypes.JSONB,
                allowNull: false,
                field: 'raw_response',
            },
            createdAt: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: false,
                defaultValue: sequelize_1.DataTypes.NOW,
                field: 'created_at',
            },
        }, {
            sequelize,
            tableName: 'can_register_response',
            timestamps: false,
        });
        return CanRegisterResponse;
    }
}
exports.CanRegisterResponse = CanRegisterResponse;

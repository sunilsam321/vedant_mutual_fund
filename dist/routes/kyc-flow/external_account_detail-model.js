"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExternalAccountDetail = void 0;
const sequelize_1 = require("sequelize");
class ExternalAccountDetail extends sequelize_1.Model {
    static initModel(sequelize) {
        ExternalAccountDetail.init({
            id: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            username: {
                type: sequelize_1.DataTypes.TEXT,
            },
            password: {
                type: sequelize_1.DataTypes.TEXT,
            },
            membercode: {
                type: sequelize_1.DataTypes.TEXT,
            },
            account_type: {
                type: sequelize_1.DataTypes.TEXT,
            },
            external_source: {
                type: sequelize_1.DataTypes.TEXT,
            },
            token: {
                type: sequelize_1.DataTypes.TEXT,
            },
            tokenExpiry: {
                type: sequelize_1.DataTypes.DATE,
            },
            api_base_url: {
                type: sequelize_1.DataTypes.TEXT,
            },
            mfu_secret: {
                type: sequelize_1.DataTypes.TEXT,
            },
            mfu_IV: {
                type: sequelize_1.DataTypes.TEXT,
            },
            sender_id: {
                type: sequelize_1.DataTypes.TEXT,
            },
            entity_id: {
                type: sequelize_1.DataTypes.TEXT,
            },
            template_id: {
                type: sequelize_1.DataTypes.TEXT,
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
        return ExternalAccountDetail;
    }
}
exports.ExternalAccountDetail = ExternalAccountDetail;

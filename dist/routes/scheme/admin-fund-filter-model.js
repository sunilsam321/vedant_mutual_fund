"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminFundExploreFilter = void 0;
const sequelize_1 = require("sequelize");
class AdminFundExploreFilter extends sequelize_1.Model {
    static initModel(sequelize) {
        AdminFundExploreFilter.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            filter_data: {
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
        return AdminFundExploreFilter;
    }
}
exports.AdminFundExploreFilter = AdminFundExploreFilter;

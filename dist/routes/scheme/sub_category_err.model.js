"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubCategoryErr = void 0;
const sequelize_1 = require("sequelize");
class SubCategoryErr extends sequelize_1.Model {
    static initModel(sequelize) {
        SubCategoryErr.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            subcategory_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            err_perc: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            createdBy: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            modifiedBy: {
                type: sequelize_1.DataTypes.INTEGER,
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
        return SubCategoryErr;
    }
}
exports.SubCategoryErr = SubCategoryErr;

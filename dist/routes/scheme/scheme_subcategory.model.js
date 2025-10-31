"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemeSubcategory = void 0;
const sequelize_1 = require("sequelize");
class SchemeSubcategory extends sequelize_1.Model {
    static initModel(sequelize) {
        SchemeSubcategory.init({
            Id: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                unique: true
            },
            category_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            Name: {
                type: sequelize_1.DataTypes.STRING,
            },
            msname: {
                type: sequelize_1.DataTypes.STRING,
            },
            icon_name: {
                type: sequelize_1.DataTypes.STRING,
            },
            short_name: {
                type: sequelize_1.DataTypes.STRING,
            },
            isIndex: {
                type: sequelize_1.DataTypes.BOOLEAN,
                defaultValue: false
            },
            createdBy: {
                type: sequelize_1.DataTypes.INTEGER
            },
            modifiedBy: {
                type: sequelize_1.DataTypes.INTEGER
            },
            createdAt: {
                type: sequelize_1.DataTypes.DATE
            },
            updatedAt: {
                type: sequelize_1.DataTypes.DATE
            }
        }, {
            sequelize
        });
        return SchemeSubcategory;
    }
}
exports.SchemeSubcategory = SchemeSubcategory;

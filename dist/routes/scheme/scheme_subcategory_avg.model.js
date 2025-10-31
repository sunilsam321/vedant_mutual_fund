"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemeSubcategoryAvg = void 0;
const sequelize_1 = require("sequelize");
class SchemeSubcategoryAvg extends sequelize_1.Model {
    static initModel(sequelize) {
        SchemeSubcategoryAvg.init({
            Id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true
            },
            scheme_subcategory_id: {
                type: sequelize_1.DataTypes.INTEGER
            },
            nav_date: {
                type: sequelize_1.DataTypes.DATE
            },
            avg_value: {
                type: sequelize_1.DataTypes.FLOAT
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
        return SchemeSubcategoryAvg;
    }
}
exports.SchemeSubcategoryAvg = SchemeSubcategoryAvg;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemeSubcategoryReturns = void 0;
const sequelize_1 = require("sequelize");
class SchemeSubcategoryReturns extends sequelize_1.Model {
    static initModel(sequelize) {
        SchemeSubcategoryReturns.init({
            Id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true
            },
            subcategory_id: {
                type: sequelize_1.DataTypes.INTEGER
            },
            return_1yr: {
                type: sequelize_1.DataTypes.FLOAT
            },
            return_3yr: {
                type: sequelize_1.DataTypes.FLOAT
            },
            return_5yr: {
                type: sequelize_1.DataTypes.FLOAT
            },
            return_10yr: {
                type: sequelize_1.DataTypes.FLOAT
            },
            return_tilldate: {
                type: sequelize_1.DataTypes.DATE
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
        return SchemeSubcategoryReturns;
    }
}
exports.SchemeSubcategoryReturns = SchemeSubcategoryReturns;

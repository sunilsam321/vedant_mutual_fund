"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemeCategory = void 0;
const sequelize_1 = require("sequelize");
class SchemeCategory extends sequelize_1.Model {
    static initModel(sequelize) {
        SchemeCategory.init({
            ID: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true
            },
            Name: {
                type: sequelize_1.DataTypes.STRING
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
        return SchemeCategory;
    }
}
exports.SchemeCategory = SchemeCategory;

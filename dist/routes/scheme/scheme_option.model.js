"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemeOption = void 0;
const sequelize_1 = require("sequelize");
class SchemeOption extends sequelize_1.Model {
    static initModel(sequelize) {
        SchemeOption.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true
            },
            option: {
                type: sequelize_1.DataTypes.STRING
            },
            isDividend: {
                type: sequelize_1.DataTypes.BOOLEAN,
                allowNull: false,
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
        return SchemeOption;
    }
}
exports.SchemeOption = SchemeOption;

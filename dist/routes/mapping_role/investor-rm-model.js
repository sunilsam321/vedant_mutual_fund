"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RmInvestorMapping = void 0;
const sequelize_1 = require("sequelize");
class RmInvestorMapping extends sequelize_1.Model {
    static initModel(sequelize) {
        RmInvestorMapping.init({
            id: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            rm_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            investor_id: {
                type: sequelize_1.DataTypes.INTEGER,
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
        return RmInvestorMapping;
    }
}
exports.RmInvestorMapping = RmInvestorMapping;

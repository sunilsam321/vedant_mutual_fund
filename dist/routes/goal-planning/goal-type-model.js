"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoalType = void 0;
const sequelize_1 = require("sequelize");
class GoalType extends sequelize_1.Model {
    static initModel(sequelize) {
        GoalType.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            goal_name: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: false
            },
            goal_icon: {
                type: sequelize_1.DataTypes.STRING,
            },
            isActive: {
                type: sequelize_1.DataTypes.BOOLEAN,
                defaultValue: true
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
        return GoalType;
    }
}
exports.GoalType = GoalType;

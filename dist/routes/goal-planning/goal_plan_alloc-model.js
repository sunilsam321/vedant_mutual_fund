"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoalPlanAlloc = void 0;
const sequelize_1 = require("sequelize");
class GoalPlanAlloc extends sequelize_1.Model {
    static initModel(sequelize) {
        GoalPlanAlloc.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            goal_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            risk_category_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            scheme_cate_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            scheme_subcate_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            scheme_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            weightage: {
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
        return GoalPlanAlloc;
    }
}
exports.GoalPlanAlloc = GoalPlanAlloc;

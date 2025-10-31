"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoalPlanUserAlloc = void 0;
const sequelize_1 = require("sequelize");
class GoalPlanUserAlloc extends sequelize_1.Model {
    static initModel(sequelize) {
        GoalPlanUserAlloc.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            goal_plan_id: {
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
        return GoalPlanUserAlloc;
    }
}
exports.GoalPlanUserAlloc = GoalPlanUserAlloc;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoalPlanAllocationSIP = void 0;
const sequelize_1 = require("sequelize");
class GoalPlanAllocationSIP extends sequelize_1.Model {
    static initModel(sequelize) {
        GoalPlanAllocationSIP.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            goal_plan_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            scheme_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            sip_amount: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            sip_duration: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            sip_frequency: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            bse_order_id: {
                type: sequelize_1.DataTypes.STRING(255),
            },
            createdBy: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            modifiedBy: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            createdAt: {
                type: sequelize_1.DataTypes.DATE,
                defaultValue: sequelize.literal("CURRENT_TIMESTAMP"),
            },
            updatedAt: {
                type: sequelize_1.DataTypes.DATE,
                defaultValue: sequelize.literal("CURRENT_TIMESTAMP"),
            },
        }, {
            sequelize,
            freezeTableName: true,
        });
        return GoalPlanAllocationSIP;
    }
}
exports.GoalPlanAllocationSIP = GoalPlanAllocationSIP;

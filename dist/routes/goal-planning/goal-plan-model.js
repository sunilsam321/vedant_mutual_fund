"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoalPlan = void 0;
const sequelize_1 = require("sequelize");
class GoalPlan extends sequelize_1.Model {
    static initModel(sequelize) {
        GoalPlan.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            goal_type_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            goal_label: {
                type: sequelize_1.DataTypes.STRING(255),
            },
            user_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            target_amt: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            calc_amt: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            lumpsum_amt: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            duration_mts: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            err_perc: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            risk_category_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            sip_amt: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            sip_duration_mts: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            second_field: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            is_completed: {
                type: sequelize_1.DataTypes.BOOLEAN,
                defaultValue: false
            },
            goal_exec_date: {
                type: sequelize_1.DataTypes.DATE,
            },
            inflation_perc: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            lumpsum_current_amt: {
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
                defaultValue: sequelize.literal("CURRENT_TIMESTAMP")
            },
            updatedAt: {
                type: sequelize_1.DataTypes.DATE,
                defaultValue: sequelize_1.Sequelize.literal("CURRENT_TIMESTAMP"),
            },
        }, {
            sequelize,
            freezeTableName: true,
        });
        return GoalPlan;
    }
}
exports.GoalPlan = GoalPlan;

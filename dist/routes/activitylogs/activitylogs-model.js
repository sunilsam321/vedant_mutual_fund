"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ActivityLogs = void 0;
const sequelize_1 = require("sequelize");
class ActivityLogs extends sequelize_1.Model {
    static initModel(sequelize) {
        ActivityLogs.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true
            },
            userId: {
                type: sequelize_1.DataTypes.INTEGER
            },
            oldData: {
                type: sequelize_1.DataTypes.TEXT
            },
            newData: {
                type: sequelize_1.DataTypes.TEXT
            },
            activityType: {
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
        return ActivityLogs;
    }
}
exports.ActivityLogs = ActivityLogs;

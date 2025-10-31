"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApplicationActivityLogs = void 0;
const sequelize_1 = require("sequelize");
class ApplicationActivityLogs extends sequelize_1.Model {
    static initModel(sequelize) {
        ApplicationActivityLogs.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true
            },
            userId: {
                type: sequelize_1.DataTypes.INTEGER
            },
            request: {
                type: sequelize_1.DataTypes.TEXT
            },
            response: {
                type: sequelize_1.DataTypes.TEXT
            },
            requestType: {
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
        return ApplicationActivityLogs;
    }
}
exports.ApplicationActivityLogs = ApplicationActivityLogs;

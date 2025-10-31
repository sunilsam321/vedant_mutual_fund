"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemeBenchmarksValues = void 0;
const sequelize_1 = require("sequelize");
class SchemeBenchmarksValues extends sequelize_1.Model {
    static initModel(sequelize) {
        SchemeBenchmarksValues.init({
            Id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true
            },
            benchmark_id: {
                type: sequelize_1.DataTypes.INTEGER
            },
            index_date: {
                type: sequelize_1.DataTypes.DATE
            },
            index_value: {
                type: sequelize_1.DataTypes.FLOAT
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
        return SchemeBenchmarksValues;
    }
}
exports.SchemeBenchmarksValues = SchemeBenchmarksValues;

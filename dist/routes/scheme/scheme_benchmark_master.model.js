"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemeBenchmarksMaster = void 0;
const sequelize_1 = require("sequelize");
class SchemeBenchmarksMaster extends sequelize_1.Model {
    static initModel(sequelize) {
        SchemeBenchmarksMaster.init({
            benchmark_id: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                unique: true
            },
            ms_index_id: {
                type: sequelize_1.DataTypes.STRING
            },
            benchmark_name: {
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
        return SchemeBenchmarksMaster;
    }
}
exports.SchemeBenchmarksMaster = SchemeBenchmarksMaster;

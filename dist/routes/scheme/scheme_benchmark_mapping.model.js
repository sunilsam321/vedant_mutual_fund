"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemeBenchmarksMapping = void 0;
const sequelize_1 = require("sequelize");
class SchemeBenchmarksMapping extends sequelize_1.Model {
    static initModel(sequelize) {
        SchemeBenchmarksMapping.init({
            id: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                unique: true
            },
            schemeISIN: {
                type: sequelize_1.DataTypes.STRING
            },
            ms_index_id: {
                type: sequelize_1.DataTypes.STRING
            },
            benchmark_id_FK: {
                type: sequelize_1.DataTypes.INTEGER
            },
            index_weighting: {
                type: sequelize_1.DataTypes.INTEGER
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
        return SchemeBenchmarksMapping;
    }
}
exports.SchemeBenchmarksMapping = SchemeBenchmarksMapping;

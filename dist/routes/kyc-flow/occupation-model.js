"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OccupationMaster = void 0;
const sequelize_1 = require("sequelize");
class OccupationMaster extends sequelize_1.Model {
    static initModel(sequelize) {
        OccupationMaster.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            occupation: {
                type: sequelize_1.DataTypes.STRING,
            },
            occ_code: {
                type: sequelize_1.DataTypes.STRING,
            },
            bse_occ_code: {
                type: sequelize_1.DataTypes.STRING,
            },
            occ_type: {
                type: sequelize_1.DataTypes.STRING,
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
        return OccupationMaster;
    }
}
exports.OccupationMaster = OccupationMaster;

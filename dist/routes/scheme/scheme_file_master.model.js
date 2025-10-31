"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemeFileMaster = void 0;
const sequelize_1 = require("sequelize");
class SchemeFileMaster extends sequelize_1.Model {
    static initModel(sequelize) {
        SchemeFileMaster.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true
            },
            schmstrhy_file: {
                type: sequelize_1.DataTypes.STRING
            },
            stpsch_file: {
                type: sequelize_1.DataTypes.STRING
            },
            sipsch_file: {
                type: sequelize_1.DataTypes.STRING
            },
            swpAmcSch_file: {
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
        return SchemeFileMaster;
    }
}
exports.SchemeFileMaster = SchemeFileMaster;

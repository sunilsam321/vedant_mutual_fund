"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemeHistoricalNav = void 0;
const sequelize_1 = require("sequelize");
class SchemeHistoricalNav extends sequelize_1.Model {
    static initModel(sequelize) {
        SchemeHistoricalNav.init({
            Id: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                unique: true
            },
            scheme_id: {
                type: sequelize_1.DataTypes.INTEGER
            },
            Value: {
                type: sequelize_1.DataTypes.FLOAT
            },
            Value_Date: {
                type: sequelize_1.DataTypes.DATE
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
        return SchemeHistoricalNav;
    }
}
exports.SchemeHistoricalNav = SchemeHistoricalNav;

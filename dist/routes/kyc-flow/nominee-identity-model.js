"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NomineeIdentity = void 0;
const sequelize_1 = require("sequelize");
class NomineeIdentity extends sequelize_1.Model {
    static initModel(sequelize) {
        NomineeIdentity.init({
            id: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            mfu_code: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: false,
                unique: true,
            },
            type: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: false,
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
        return NomineeIdentity;
    }
}
exports.NomineeIdentity = NomineeIdentity;

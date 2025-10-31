"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NomineeGuardianRelationship = void 0;
const sequelize_1 = require("sequelize");
class NomineeGuardianRelationship extends sequelize_1.Model {
    static initModel(sequelize) {
        NomineeGuardianRelationship.init({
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
            relationship: {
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
        return NomineeGuardianRelationship;
    }
}
exports.NomineeGuardianRelationship = NomineeGuardianRelationship;

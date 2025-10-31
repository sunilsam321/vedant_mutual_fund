"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NominineeRelationshipType = void 0;
const sequelize_1 = require("sequelize");
class NominineeRelationshipType extends sequelize_1.Model {
    static initModel(sequelize) {
        NominineeRelationshipType.init({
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
        return NominineeRelationshipType;
    }
}
exports.NominineeRelationshipType = NominineeRelationshipType;

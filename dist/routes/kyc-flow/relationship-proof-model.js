"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RelationshipProof = void 0;
const sequelize_1 = require("sequelize");
class RelationshipProof extends sequelize_1.Model {
    static initModel(sequelize) {
        RelationshipProof.init({
            id: {
                type: sequelize_1.DataTypes.BIGINT,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            code: {
                type: sequelize_1.DataTypes.STRING,
            },
            type: {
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
        return RelationshipProof;
    }
}
exports.RelationshipProof = RelationshipProof;

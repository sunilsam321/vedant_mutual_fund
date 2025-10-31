"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PersonalDocuments = void 0;
const sequelize_1 = require("sequelize");
class PersonalDocuments extends sequelize_1.Model {
    static initModel(sequelize) {
        PersonalDocuments.init({
            id: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            investor_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            photo: {
                type: sequelize_1.DataTypes.STRING,
            },
            signature: {
                type: sequelize_1.DataTypes.STRING,
            },
            self_video: {
                type: sequelize_1.DataTypes.STRING,
            },
            video_otp: {
                type: sequelize_1.DataTypes.INTEGER,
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
        return PersonalDocuments;
    }
}
exports.PersonalDocuments = PersonalDocuments;

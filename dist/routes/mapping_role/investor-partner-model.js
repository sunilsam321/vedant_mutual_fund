"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PartnerInvestorMapping = void 0;
const sequelize_1 = require("sequelize");
class PartnerInvestorMapping extends sequelize_1.Model {
    static initModel(sequelize) {
        PartnerInvestorMapping.init({
            id: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                unique: true,
            },
            partner_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            investor_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            createdBy: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            modifiedBy: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            createdAt: {
                type: sequelize_1.DataTypes.DATE,
            },
            updatedAt: {
                type: sequelize_1.DataTypes.DATE,
            },
            is_delete: {
                type: sequelize_1.DataTypes.BOOLEAN,
                defaultValue: false
            }
        }, {
            sequelize,
            freezeTableName: true,
        });
        return PartnerInvestorMapping;
    }
}
exports.PartnerInvestorMapping = PartnerInvestorMapping;

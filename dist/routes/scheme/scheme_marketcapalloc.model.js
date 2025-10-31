"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemeMarketCapAlloc = void 0;
const sequelize_1 = require("sequelize");
class SchemeMarketCapAlloc extends sequelize_1.Model {
    static initModel(sequelize) {
        SchemeMarketCapAlloc.init({
            marketcap_id: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                unique: true
            },
            mstar_id: {
                type: sequelize_1.DataTypes.STRING,
            },
            scheme_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            scheme_isin: {
                type: sequelize_1.DataTypes.STRING,
            },
            marketcap_giant: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            marketcap_large: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            marketcap_mid: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            marketcap_small: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            marketcap_micro: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            assetalloc_equity: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            assetalloc_bond: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            assetalloc_cash: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            assetalloc_others: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            equistyle_largeValue: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            equistyle_largeCore: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            equistyle_largeGrowth: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            equistyle_midValue: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            equistyle_midCore: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            equistyle_midGrowth: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            equistyle_smallValue: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            equistyle_smallCore: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            equistyle_smallGrowth: {
                type: sequelize_1.DataTypes.FLOAT,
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
            sequelize,
        });
        return SchemeMarketCapAlloc;
    }
}
exports.SchemeMarketCapAlloc = SchemeMarketCapAlloc;

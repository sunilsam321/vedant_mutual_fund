"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemePerformance = void 0;
const sequelize_1 = require("sequelize");
class SchemePerformance extends sequelize_1.Model {
    static initModel(sequelize) {
        SchemePerformance.init({
            id: {
                type: sequelize_1.DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
                unique: true
            },
            scheme_id: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            ISIN: {
                type: sequelize_1.DataTypes.STRING,
            },
            MStarId: {
                type: sequelize_1.DataTypes.STRING,
            },
            OverallRating: {
                type: sequelize_1.DataTypes.INTEGER,
            },
            Rating3Year: {
                type: sequelize_1.DataTypes.STRING,
            },
            Rating5Year: {
                type: sequelize_1.DataTypes.STRING,
            },
            Rating10Year: {
                type: sequelize_1.DataTypes.STRING,
            },
            Return1d: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Return1w: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Return1mth: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Return3mth: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Return6mth: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Return1yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Returns2yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Returns3yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Returns5yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Returns7yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Returns10yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Returns15yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            ReturnSinceIncep: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            ReturnYTD: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            SIPReturn1Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            SIPReturn3Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            SIPReturn5Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            SIPReturn10Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            AUM: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            AUMDate: {
                type: sequelize_1.DataTypes.STRING,
            },
            Nav: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            NavDate: {
                type: sequelize_1.DataTypes.DATE,
            },
            NavChange: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            NavChangePercentage: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            internalOverallRating: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            performanceRating: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            safetyRating: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            volatilityRating: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            CategoryAvgReturn1yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            CategoryAvgReturns2yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            CategoryAvgReturns3yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            CategoryAvgReturns5yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            CategoryAvgReturns10yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            CategoryAvgReturns15yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            AUMPrevMonth: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            AUMPrevMonthDate: {
                type: sequelize_1.DataTypes.DATE,
            },
            AUMPrevYear: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            AUMPrevYearDate: {
                type: sequelize_1.DataTypes.DATE,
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
        }, {
            sequelize,
        });
        return SchemePerformance;
    }
}
exports.SchemePerformance = SchemePerformance;

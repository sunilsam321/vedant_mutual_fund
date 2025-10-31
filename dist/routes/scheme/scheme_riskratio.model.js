"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SchemeRiskRatio = void 0;
const sequelize_1 = require("sequelize");
class SchemeRiskRatio extends sequelize_1.Model {
    static initModel(sequelize) {
        SchemeRiskRatio.init({
            id: {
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
            ISIN: {
                type: sequelize_1.DataTypes.STRING,
            },
            StandardDeviation1Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            StandardDeviation3Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            StandardDeviation5Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            StandardDeviation10Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            SharpeRatio1Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            SharpeRatio3Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            SharpeRatio5Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            SharpeRatio10Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            SortinoRatio1Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            SortinoRatio3Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            SortinoRatio5Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            SortinoRatio10Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Alpha1Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Alpha3Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Alpha5Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Alpha10Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Beta1Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Beta3Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Beta5Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Beta10Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            RSquared1Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            RSquared3Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            RSquared5Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            RSquared10Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            CaptureUpside1Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            CaptureUpside3Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            CaptureUpside5Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            CaptureUpside10Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            CaptureDownside1Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            CaptureDownside3Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            CaptureDownside5Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            CaptureDownside10Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            MaxDrawdown1Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            MaxDrawdown3Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            MaxDrawdown5Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            MaxDrawdown10Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Treynor1Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Treynor3Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Treynor5Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Treynor10Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Information1Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Information3Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Information5Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Information10Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Mean1Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Mean3Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Mean5Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            Mean10Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            TrackingError1Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            TrackingError3Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            TrackingError5Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            TrackingError10Yr: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            AnnualReportTurnoverRatio: {
                type: sequelize_1.DataTypes.FLOAT,
            },
            AnnualReportTurnoverRatioDate: {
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
        return SchemeRiskRatio;
    }
}
exports.SchemeRiskRatio = SchemeRiskRatio;

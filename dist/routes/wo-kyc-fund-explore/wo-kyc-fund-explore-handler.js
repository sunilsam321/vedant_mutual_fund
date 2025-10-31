"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getSchemeDataByWithoutKYC = void 0;
const init_control_db_1 = require("../../db/core/init-control-db");
const getSchemeDataByWithoutKYC = () => {
    return init_control_db_1.WithoutKYCFundExplore.findAll({
        include: [
            {
                model: init_control_db_1.SchemeMaster,
                attributes: {
                    exclude: [
                        "ProductCode",
                        "switch_flag",
                        "stp_flag",
                        "swp_flag",
                        "riskLevel",
                        "nfo_start_date",
                        "nfo_end_date",
                        "bse_amc_code",
                        "bse_scheme_name",
                        "morningstar_rank",
                        "initial_lockup_period",
                    ],
                },
                include: [
                    {
                        model: init_control_db_1.SchemeCategory,
                        attributes: ["ID", "Name"],
                    },
                    {
                        model: init_control_db_1.SchemeSubcategory,
                        attributes: ["Id", "Name"],
                    },
                    {
                        model: init_control_db_1.SchemePerformance,
                        attributes: {
                            exclude: [
                                "MStarId",
                                "ReturnYTD",
                                "SIPReturn1Yr",
                                "SIPReturn3Yr",
                                "SIPReturn10Yr",
                                "AUMDate",
                                "NavDate",
                                "internalOverallRating",
                                "volatilityRating",
                                "safetyRating",
                                "performanceRating",
                                "AUMPrevMonth",
                                "AUMPrevMonthDate",
                                "AUMPrevYear",
                                "AUMPrevYearDate",
                            ],
                        },
                    },
                    {
                        model: init_control_db_1.AMCMaster,
                        attributes: ["id", "Name", "amc_reg_name", "amc_logo"]
                    }
                ]
            }
        ]
    });
};
exports.getSchemeDataByWithoutKYC = getSchemeDataByWithoutKYC;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRatioSchemeData = exports.findMutualHoldingTypeData = exports.findMutualRelatedSchemeData = exports.getSchemeHistoricalInceptiionData = exports.getSchemeSinceInceptionData = exports.getSchemeHistoricalNavData = exports.findHoldingTypeData = exports.findSchemeHoldingData = exports.getSchemeDataByManager = exports.getFundManagerDataById = exports.getFundManagerDataBySchemeId = exports.findReturnAVGSchemeData = exports.findRelatedSchemeData = exports.findAnnualReportTurnoveRatioData = exports.findPBRatioData = exports.findPERatioData = exports.getAllSchemeByAMCId = exports.getAllSchemeByISIN = exports.getSchemeDataById = exports.getSubCategoryErrList = exports.getAllSchemeSubCategorybyId = exports.getAllSchemeCategory = void 0;
const sequelize_1 = require("sequelize");
const init_control_db_1 = require("../../db/core/init-control-db");
const date_fns_1 = require("date-fns");
const { MakeQuery } = require("../../services/model-service");
const getAllSchemeCategory = () => {
    return init_control_db_1.SchemeCategory.findAll();
};
exports.getAllSchemeCategory = getAllSchemeCategory;
const getAllSchemeSubCategorybyId = (params) => {
    return init_control_db_1.SchemeSubcategory.findAll({
        where: {
            category_id: params.id
        }
    });
};
exports.getAllSchemeSubCategorybyId = getAllSchemeSubCategorybyId;
const getSubCategoryErrList = () => {
    return init_control_db_1.SubCategoryErr.findAll();
};
exports.getSubCategoryErrList = getSubCategoryErrList;
const getSchemeDataById = (id) => {
    return init_control_db_1.SchemeMaster.findOne({
        where: {
            id: id
        },
        attributes: {
            exclude: [
                "ProductCode",
                "switch_flag",
                "stp_flag",
                "swp_flag",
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
                model: init_control_db_1.SchemeRiskRatio,
                attributes: {
                    exclude: [
                        "StandardDeviation10Yr",
                        "SharpeRatio10Yr",
                        "SortinoRatio10Yr",
                        "Alpha10Yr",
                        "SIPReturn10Yr",
                        "Beta10Yr",
                        "RSquared1Yr",
                        "RSquared3Yr",
                        "RSquared5Yr",
                        "RSquared10Yr",
                        "CaptureUpside1Yr",
                        "CaptureUpside3Yr",
                        "CaptureUpside5Yr",
                        "CaptureUpside10Yr",
                        "CaptureDownside3Yr",
                        "CaptureDownside5Yr",
                        "CaptureDownside10Yr",
                        "MaxDrawdown1Yr",
                        "MaxDrawdown3Yr",
                        "MaxDrawdown5Yr",
                        "MaxDrawdown10Yr",
                        "Treynor1Yr",
                        "Treynor3Yr",
                        "Treynor5Yr",
                        "Treynor10Yr",
                        "Information1Yr",
                        "Information3Yr",
                        "Information5Yr",
                        "Information10Yr",
                        "Mean1Yr",
                        "Mean3Yr",
                        "Mean5Yr",
                        "Mean10Yr",
                        "TrackingError1Yr",
                        "TrackingError3Yr",
                        "TrackingError5Yr",
                        "TrackingError10Yr",
                        "AnnualReportTurnoverRatioDate",
                    ],
                },
            },
            {
                model: init_control_db_1.AMCMaster,
                attributes: ["id", "Name", "amc_reg_name", "amc_logo"]
            },
            {
                model: init_control_db_1.SchemeBenchmarksMapping,
                attributes: ["schemeISIN", "benchmark_id_FK"],
                include: [
                    {
                        model: init_control_db_1.SchemeBenchmarksMaster,
                        attributes: ["benchmark_id", "benchmark_name"]
                    }
                ]
            },
            {
                model: init_control_db_1.SchemeOption,
                attributes: ["id", "option"]
            }
        ]
    });
};
exports.getSchemeDataById = getSchemeDataById;
const getAllSchemeByISIN = (body) => {
    return init_control_db_1.SchemeMaster.findOne({
        where: {
            schemeISIN: body.schemeISIN
        },
    });
};
exports.getAllSchemeByISIN = getAllSchemeByISIN;
const getAllSchemeByAMCId = (body) => {
    return init_control_db_1.SchemeMaster.findAll({
        where: {
            amc_id: body.amc_id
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
                model: init_control_db_1.AMCMaster,
                attributes: ["id", "Name", "amc_reg_name", "amc_logo"]
            }
        ]
    });
};
exports.getAllSchemeByAMCId = getAllSchemeByAMCId;
const findPERatioData = (body) => {
    return init_control_db_1.SchemeMaster.findAll({
        attributes: [
            [(0, sequelize_1.fn)('AVG', (0, sequelize_1.col)('pe_ratio')), 'pe_ratio_AVG'],
            [(0, sequelize_1.fn)('MIN', (0, sequelize_1.col)('pe_ratio')), 'min_pe_ratio'],
            [(0, sequelize_1.fn)('MAX', (0, sequelize_1.col)('pe_ratio')), 'max_pe_ratio'],
            [(0, sequelize_1.fn)('COUNT', (0, sequelize_1.col)('*')), 'total_schemes']
        ],
        where: {
            categoryid: body.categoryId,
            subcategory_id: body.subCategoryId,
            scheme_type: 'R',
            option_id: 1
        },
        raw: true
    });
};
exports.findPERatioData = findPERatioData;
const findPBRatioData = (body) => {
    return init_control_db_1.SchemeMaster.findAll({
        attributes: [
            [(0, sequelize_1.fn)('AVG', (0, sequelize_1.col)('pb_ratio')), 'pb_ratio_AVG'],
            [(0, sequelize_1.fn)('MIN', (0, sequelize_1.col)('pb_ratio')), 'min_pb_ratio'],
            [(0, sequelize_1.fn)('MAX', (0, sequelize_1.col)('pb_ratio')), 'max_pb_ratio'],
            [(0, sequelize_1.fn)('COUNT', (0, sequelize_1.col)('*')), 'total_schemes']
        ],
        where: {
            categoryid: body.categoryId,
            subcategory_id: body.subCategoryId,
            scheme_type: 'R',
            option_id: 1
        },
        raw: true
    });
};
exports.findPBRatioData = findPBRatioData;
const findAnnualReportTurnoveRatioData = (body) => {
    return init_control_db_1.SchemeRiskRatio.findAll({
        attributes: [
            // [col("SchemeMaster.id"), "schemeMasterId"],
            [(0, sequelize_1.fn)("AVG", (0, sequelize_1.col)("AnnualReportTurnoverRatio")), "AnnualReportTurnoverRatio_AVG"],
            [(0, sequelize_1.fn)("MIN", (0, sequelize_1.col)("AnnualReportTurnoverRatio")), "min_AnnualReportTurnoverRatio"],
            [(0, sequelize_1.fn)("MAX", (0, sequelize_1.col)("AnnualReportTurnoverRatio")), "max_AnnualReportTurnoverRatio"],
            [(0, sequelize_1.fn)("COUNT", (0, sequelize_1.col)('*')), "total_schemes"],
        ],
        include: [
            {
                model: init_control_db_1.SchemeMaster,
                attributes: ['subcategory_id'],
                where: {
                    categoryid: body.categoryId,
                    subcategory_id: body.subCategoryId,
                    scheme_type: "R",
                    option_id: 1,
                },
            },
        ],
        group: ['subcategory_id'],
        raw: true,
    });
};
exports.findAnnualReportTurnoveRatioData = findAnnualReportTurnoveRatioData;
const findRelatedSchemeData = (body) => {
    return init_control_db_1.SchemeMaster.findAll({
        where: {
            option_id: { [sequelize_1.Op.ne]: body.optionId },
            id: { [sequelize_1.Op.ne]: body.schemeId },
            amc_id: body.amcId,
            scheme_type: 'R'
        },
        attributes: ["id", "ms_fullname"],
        include: [
            {
                model: init_control_db_1.SchemePerformance,
                attributes: ["id", "scheme_id", "Nav", "Return1d", "Return1w", "Return1mth", "Return3mth", "Return6mth", "Return1yr", "Returns3yr", "Returns5yr"]
            }
        ]
    });
};
exports.findRelatedSchemeData = findRelatedSchemeData;
const findReturnAVGSchemeData = (body) => {
    return init_control_db_1.SchemePerformance.findAll({
        attributes: [
            [(0, sequelize_1.fn)('AVG', (0, sequelize_1.col)('Return1d')), 'Return1d_AVG'],
            [(0, sequelize_1.fn)('AVG', (0, sequelize_1.col)('Return1w')), 'Return1w_AVG'],
            [(0, sequelize_1.fn)('AVG', (0, sequelize_1.col)('Return1mth')), 'Return1mth_AVG'],
            [(0, sequelize_1.fn)('AVG', (0, sequelize_1.col)('Return3mth')), 'Return3mth_AVG'],
            [(0, sequelize_1.fn)('AVG', (0, sequelize_1.col)('Return6mth')), 'Return6mth_AVG'],
            [(0, sequelize_1.fn)('AVG', (0, sequelize_1.col)('Return1yr')), 'Return1yr_AVG'],
            [(0, sequelize_1.fn)('AVG', (0, sequelize_1.col)('Returns2yr')), 'Returns2yr_AVG'],
            [(0, sequelize_1.fn)('AVG', (0, sequelize_1.col)('Returns3yr')), 'Returns3yr_AVG'],
            [(0, sequelize_1.fn)('AVG', (0, sequelize_1.col)('Returns5yr')), 'Returns5yr_AVG'],
            [(0, sequelize_1.fn)('AVG', (0, sequelize_1.col)('Returns10yr')), 'Returns10yr_AVG'],
        ],
        include: [
            {
                model: init_control_db_1.SchemeMaster,
                attributes: [],
                where: {
                    categoryid: body.categoryId,
                    subcategory_id: body.subCategoryId,
                    scheme_type: 'R',
                    option_id: 1
                },
            },
        ],
        group: ['subcategory_id'],
        raw: true,
    });
};
exports.findReturnAVGSchemeData = findReturnAVGSchemeData;
const getFundManagerDataBySchemeId = (body) => {
    return init_control_db_1.SchemeFundManager.findAll({
        where: {
            scheme_isin: body.schemeISINNo
        },
        include: [
            {
                model: init_control_db_1.FundManagersMaster
            }
        ]
    });
};
exports.getFundManagerDataBySchemeId = getFundManagerDataBySchemeId;
const getFundManagerDataById = (body) => {
    return init_control_db_1.SchemeFundManager.findOne({
        where: {
            scheme_manager_id: body.managerId
        },
        include: [
            {
                model: init_control_db_1.FundManagersMaster
            }
        ]
    });
};
exports.getFundManagerDataById = getFundManagerDataById;
const getSchemeDataByManager = (body) => {
    return init_control_db_1.SchemeFundManager.findAll({
        where: {
            manager_id: body.managerId
        },
        include: [
            {
                model: init_control_db_1.SchemeMaster,
                attributes: ["id", "ms_fullname", "categoryid"],
                where: {
                    categoryid: body.categoryId
                },
                include: [
                    {
                        model: init_control_db_1.SchemePerformance,
                        attributes: ["id", "scheme_id", "AUM", "Nav", "Return1yr", "Returns3yr", "Returns5yr", "Returns10yr"]
                    }
                ]
            }
        ]
    });
};
exports.getSchemeDataByManager = getSchemeDataByManager;
const findSchemeHoldingData = async (body) => {
    let maxDate = null;
    for (let i = 0; i < 12; i++) {
        maxDate = await init_control_db_1.SchemeHoldings.max("as_on_date", {
            where: {
                ISIN: body?.schemeISINNo,
                as_on_date: {
                    [sequelize_1.Op.lte]: body.endOfPreviousMonth,
                },
            },
        });
        if (maxDate) {
            // Convert to Date if needed
            const date = new Date(maxDate);
            // Force to month end
            maxDate = (0, date_fns_1.endOfMonth)(date);
            const rawMaxDate = new Date(maxDate); // Your string → Date
            rawMaxDate.setUTCHours(0, 0, 0, 0); // OR setHours if you want localconst rawMaxDate = new Date(maxDate);  // Your string → Date
            rawMaxDate.setUTCHours(0, 0, 0, 0); // OR setHours if you want local
            maxDate = rawMaxDate;
        }
        // if (maxDate) break;
        // Try previous month
        // body.endOfPreviousMonth = endOfMonth(subMonths(body.endOfPreviousMonth, 1));
    }
    // // 1️⃣ Get latest date
    // let maxDate: any = await SchemeHoldings.max("as_on_date", {
    //     where: {
    //         ISIN: body?.schemeISINNo,
    //         as_on_date: {
    //             [Op.lte]: body.endOfPreviousMonth,
    //         },
    //         // detail_holding_type: type
    //     },
    // });
    if (!maxDate)
        return [];
    // 2️⃣ Get all rows for that date
    return await init_control_db_1.SchemeHoldings.findAll({
        where: {
            ISIN: body?.schemeISINNo,
            as_on_date: maxDate,
            detail_holding_type: { [sequelize_1.Op.in]: ["EQUITY", "CASH", "DEBT"] },
        },
        attributes: [
            "detail_holding_type",
            [(0, sequelize_1.fn)("AVG", (0, sequelize_1.col)("portfolio_weighting")), "portfolio_weighting_AVG"],
        ],
        // order: [["as_on_date", "DESC"]],
        group: ["detail_holding_type"],
        raw: true,
    });
};
exports.findSchemeHoldingData = findSchemeHoldingData;
const findHoldingTypeData = async (body) => {
    let maxDate = null;
    for (let i = 0; i < 12; i++) {
        maxDate = await init_control_db_1.SchemeHoldings.max("as_on_date", {
            where: {
                ISIN: body?.schemeISINNo,
                as_on_date: {
                    [sequelize_1.Op.lte]: body.endOfPreviousMonth,
                },
            },
        });
        if (maxDate) {
            // Convert to Date if needed
            const date = new Date(maxDate);
            // Force to month end
            maxDate = (0, date_fns_1.endOfMonth)(date);
            const rawMaxDate = new Date(maxDate); // Your string → Date
            rawMaxDate.setUTCHours(0, 0, 0, 0); // OR setHours if you want localconst rawMaxDate = new Date(maxDate);  // Your string → Date
            rawMaxDate.setUTCHours(0, 0, 0, 0); // OR setHours if you want local
            maxDate = rawMaxDate;
        }
        // if (maxDate) break;
        // Try previous month
        // body.endOfPreviousMonth = endOfMonth(subMonths(body.endOfPreviousMonth, 1));
    }
    // 1️⃣ Get latest date
    // const maxDate = await SchemeHoldings.max("as_on_date", {
    //     where: {
    //         ISIN: body?.schemeISINNo,
    //         as_on_date: {
    //             [Op.lte]: body.endOfPreviousMonth,
    //         },
    //     },
    // });
    if (!maxDate)
        return [];
    // 2️⃣ Get all rows for that date
    return await init_control_db_1.SchemeHoldings.findAll({
        where: {
            ISIN: body?.schemeISINNo,
            as_on_date: maxDate,
        },
        order: [["as_on_date", "DESC"]],
    });
};
exports.findHoldingTypeData = findHoldingTypeData;
const getSchemeHistoricalNavData = async (body) => {
    // const ids = await SchemeMaster.findAll({
    //     attributes: ['id'],
    //     where: {
    //         name: body.schemeName,
    //         option_id: 1,
    //         scheme_type: body.schemeType,
    //     },
    //     raw: true,
    // });
    // const schemeIds = ids.map((item) => item.id);
    return init_control_db_1.SchemeHistoricalNav.findAll({
        where: {
            scheme_id: body.scheme_id,
            Value_Date: {
                [sequelize_1.Op.and]: {
                    [sequelize_1.Op.gte]: body.fromDate,
                    [sequelize_1.Op.lte]: body.toDate,
                },
            },
        },
        order: [['Value_Date', 'ASC']],
        raw: true,
    });
    // return SchemeHistoricalNav.findAll({
    //     include: [{
    //         model: SchemeMaster,
    //         where: {
    //             name: body.schemeName,
    //             option_id: 1,
    //             scheme_type: body.schemeType,
    //         },
    //         attributes: [], // if you don’t want master fields in output
    //     }],
    //     where: {
    //         Value_Date: {
    //             [Op.gte]: body.fromDate,
    //             [Op.lte]: body.toDate,
    //         },
    //     },
    //     raw: true,
    // });
};
exports.getSchemeHistoricalNavData = getSchemeHistoricalNavData;
const getSchemeSinceInceptionData = async (body) => {
    return init_control_db_1.SchemeMaster.findOne({
        attributes: ['inception_date'],
        where: {
            id: body.scheme_id,
        },
        raw: true,
    });
};
exports.getSchemeSinceInceptionData = getSchemeSinceInceptionData;
const getSchemeHistoricalInceptiionData = (body) => {
    return init_control_db_1.SchemeHistoricalNav.findAll({
        where: {
            scheme_id: body.scheme_id,
            Value_Date: {
                [sequelize_1.Op.and]: {
                    [sequelize_1.Op.gte]: body.inception_date,
                    [sequelize_1.Op.lte]: new Date(),
                },
            },
        },
        raw: true,
        order: [['Value_Date', 'ASC']],
        // logging: true
    });
};
exports.getSchemeHistoricalInceptiionData = getSchemeHistoricalInceptiionData;
const findMutualRelatedSchemeData = (body) => {
    console.log(body, "body");
    return init_control_db_1.SchemeMaster.findAll({
        where: {
            option_id: body.optionId,
            // option_id: 1,
            id: { [sequelize_1.Op.ne]: body.schemeId },
            // amc_id: body.amcId,
            categoryid: body.categoryid,
            subcategory_id: body.subcategory_id,
            scheme_type: 'R'
        },
        attributes: ["id", "ms_fullname", "categoryid", "subcategory_id"],
        include: [
            {
                model: init_control_db_1.SchemePerformance,
                attributes: ["id", "scheme_id", "Nav", "Return1d", "Return1w", "Return1mth", "Return3mth", "Return6mth", "Return1yr", "Returns3yr", "Returns5yr"]
            }
        ]
    });
};
exports.findMutualRelatedSchemeData = findMutualRelatedSchemeData;
const findMutualHoldingTypeData = async (query) => {
    const { limit, offset, modelOption, orderBy, attributes, forExcel } = MakeQuery({
        query: query,
        Model: init_control_db_1.SchemeMaster,
    });
    let maxDate = null;
    for (let i = 0; i < 12; i++) {
        maxDate = await init_control_db_1.SchemeHoldings.max("as_on_date", {
            where: {
                ISIN: query?.schemeISINNo,
                as_on_date: {
                    [sequelize_1.Op.lte]: query.endOfPreviousMonth,
                },
            },
        });
        if (maxDate) {
            // Convert to Date if needed
            const date = new Date(maxDate);
            // Force to month end
            maxDate = (0, date_fns_1.endOfMonth)(date);
            const rawMaxDate = new Date(maxDate); // Your string → Date
            rawMaxDate.setUTCHours(0, 0, 0, 0); // OR setHours if you want localconst rawMaxDate = new Date(maxDate);  // Your string → Date
            rawMaxDate.setUTCHours(0, 0, 0, 0); // OR setHours if you want local
            maxDate = rawMaxDate;
        }
        // if (maxDate) break;
        // Try previous month
        // body.endOfPreviousMonth = endOfMonth(subMonths(body.endOfPreviousMonth, 1));
    }
    // 1️⃣ Get latest date
    // const maxDate = await SchemeHoldings.max("as_on_date", {
    //     where: {
    //         ISIN: body?.schemeISINNo,
    //         as_on_date: {
    //             [Op.lte]: body.endOfPreviousMonth,
    //         },
    //     },
    // });
    if (!maxDate)
        return [];
    modelOption.push({
        ISIN: query?.schemeISINNo,
        as_on_date: maxDate,
    });
    // 2️⃣ Get all rows for that date
    return await init_control_db_1.SchemeHoldings.findAndCountAll({
        where: modelOption,
        limit,
        offset,
        order: [["as_on_date", "DESC"]],
    });
};
exports.findMutualHoldingTypeData = findMutualHoldingTypeData;
const getRatioSchemeData = (body) => {
    return init_control_db_1.SchemeRiskRatio.findOne({
        where: {
            scheme_id: body.schemeId,
            ISIN: body.schemeISINNo
        }
    });
};
exports.getRatioSchemeData = getRatioSchemeData;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateAdminFilterForInvester = exports.findAdminFilterForInvester = exports.createAdminFilterForInvester = exports.getSchemeDataByFindBenchMark = exports.getSchemeDataBySubCatAvg = exports.getAMC = exports.getNatureList = exports.getCategoryWithSubCategory = exports.getFundPickerData = void 0;
const sequelize_1 = require("sequelize");
const amc_master_model_1 = require("../amc_master/amc_master-model");
const scheme_category_model_1 = require("./scheme_category.model");
const scheme_master_model_1 = require("./scheme_master.model");
const scheme_option_model_1 = require("./scheme_option.model");
const scheme_subcategory_model_1 = require("./scheme_subcategory.model");
const scheme_performance_model_1 = require("./scheme_performance.model");
const scheme_riskratio_model_1 = require("./scheme_riskratio.model");
const scheme_subcategory_avg_model_1 = require("./scheme_subcategory_avg.model");
const scheme_benchmarks_values_model_1 = require("./scheme_benchmarks_values.model");
const admin_fund_filter_model_1 = require("./admin-fund-filter-model");
const { MakeQuery } = require("../../services/model-service");
const getFundPickerData = async (query) => {
    const { limit, offset, modelOption, orderBy, attributes, forExcel } = MakeQuery({
        query: query,
        Model: scheme_master_model_1.SchemeMaster,
    });
    let modalParam = {};
    let customQuery = query.filters ? JSON.parse(query.filters) : query.filters;
    modelOption.push({
        scheme_type: 'R',
    });
    modelOption.push({
        option_id: customQuery.option_id ? customQuery.option_id : 1,
    });
    if (customQuery) {
        if (customQuery.subcategory_id && customQuery.subcategory_id.length > 0) {
            modelOption.push({
                subcategory_id: { [sequelize_1.Op.in]: customQuery.subcategory_id },
            });
        }
        if (customQuery.categoryid && customQuery.categoryid.length > 0) {
            modelOption.push({
                categoryid: { [sequelize_1.Op.in]: customQuery.categoryid },
            });
        }
        if (customQuery.amc_id) {
            modelOption.push({
                amc_id: { [sequelize_1.Op.in]: customQuery.amc_id },
            });
        }
        if (customQuery.selectInclude) {
            if (customQuery.selectInclude.selectCloseEnded && !customQuery.selectInclude.selectOpenEnded) {
                modelOption.push({
                    iscloseended: true
                });
            }
            if (customQuery.selectInclude.selectOpenEnded && !customQuery.selectInclude.selectCloseEnded) {
                modelOption.push({
                    iscloseended: false
                });
            }
            if (customQuery.selectInclude.selectIndex) {
                let schemeCatArr = await findSubCategoryData();
                modelOption.push({
                    subcategory_id: { [sequelize_1.Op.in]: schemeCatArr },
                });
            }
            if (customQuery.selectInclude.selectETF) {
                modelOption.push({
                    isETF: true
                });
            }
        }
    }
    console.log(modelOption, 'modelOption');
    let include = [
        {
            model: scheme_category_model_1.SchemeCategory,
            attributes: ["ID", "Name"],
        },
        {
            model: scheme_subcategory_model_1.SchemeSubcategory,
            attributes: ["Id", "Name"],
        },
        {
            model: scheme_performance_model_1.SchemePerformance,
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
            model: scheme_riskratio_model_1.SchemeRiskRatio,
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
        // {
        //     model: SchemeMarketCapAlloc,
        //     required: false,
        //     attributes: {
        //         exclude: ['marketcap_giant',
        //             'marketcap_small',
        //             'marketcap_micro',
        //             'marketcap_asondate',
        //             'assetalloc_equity',
        //             'assetalloc_bond',
        //             'assetalloc_cash',
        //             'assetalloc_others',
        //             'assetalloc_asondate',
        //             'equistyle_largeValue',
        //             'equistyle_largeCore',
        //             'equistyle_largeGrowth',
        //             'equistyle_midValue',
        //             'equistyle_midCore',
        //             'equistyle_midGrowth',
        //             'equistyle_smallValue',
        //             'equistyle_smallCore',
        //             'equistyle_smallGrowth',
        //             'equistyle_asondate'
        //         ]
        //     },
        // },
        // {
        //     model: SchemeHoldings,
        //     attributes: ['Id'],
        //     separate: true,
        //     where: {
        //         detail_holding_type: 'EQUITY'
        //     },
        //     required: true
        // },
        // {
        //     model: SchemeBenchmarksMapping,
        //     attributes: ['benchmark_id_FK'],
        //     required: false
        // },
        // {
        //     model: SchemeFundManager,
        //     attributes: ['scheme_manager_id', 'manager_id', 'lead_manager'],
        //     include: [{
        //         model: FundManagersMaster,
        //         attributes: ['manager_id', 'manager_name'],
        //     }],
        //     // required: true
        // },
        {
            model: amc_master_model_1.AMCMaster
        }
    ];
    if (forExcel) {
        modalParam = {
            where: modelOption,
            attributes,
            order: orderBy,
            // raw: true,
            include,
        };
        return scheme_master_model_1.SchemeMaster.findAll(modalParam);
    }
    else {
        modalParam = {
            where: modelOption,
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
            // raw: true,
            order: orderBy,
            limit,
            offset,
            include,
        };
        return scheme_master_model_1.SchemeMaster.findAndCountAll(modalParam);
    }
};
exports.getFundPickerData = getFundPickerData;
const getCategoryWithSubCategory = (query) => {
    return scheme_category_model_1.SchemeCategory.findAll({
        include: [{ model: scheme_subcategory_model_1.SchemeSubcategory }],
        order: [
            ["ID", "ASC"],
            [scheme_subcategory_model_1.SchemeSubcategory, "Name", "ASC"],
        ],
    });
};
exports.getCategoryWithSubCategory = getCategoryWithSubCategory;
const getNatureList = (query) => {
    return scheme_option_model_1.SchemeOption.findAll();
};
exports.getNatureList = getNatureList;
const getAMC = (query) => {
    return amc_master_model_1.AMCMaster.findAll({
        where: {
            isActive: true,
        },
    });
};
exports.getAMC = getAMC;
const getSchemeDataBySubCatAvg = (body) => {
    return scheme_master_model_1.SchemeMaster.findAll({
        attributes: ['subcategory_id'],
        where: {
            id: body.id,
        },
        include: [
            {
                model: scheme_subcategory_avg_model_1.SchemeSubcategoryAvg,
                required: true,
                // where: {
                //     nav_date: {
                //         [Op.and]: {
                //             [Op.gte]: body.fromDate,
                //             [Op.lte]: body.toDate,
                //         },
                //     },
                // },
            },
        ],
        raw: true,
    });
};
exports.getSchemeDataBySubCatAvg = getSchemeDataBySubCatAvg;
const getSchemeDataByFindBenchMark = (body) => {
    return scheme_master_model_1.SchemeMaster.findAll({
        attributes: ['benchmark_id'],
        where: {
            id: body.id,
        },
        include: [
            {
                model: scheme_benchmarks_values_model_1.SchemeBenchmarksValues,
                required: true,
                // where: {
                //     index_date: {
                //         [Op.and]: {
                //             [Op.gte]: body.fromDate,
                //             [Op.lte]: body.toDate,
                //         },
                //     },
                // },
            },
        ],
        raw: true,
    });
};
exports.getSchemeDataByFindBenchMark = getSchemeDataByFindBenchMark;
const findSubCategoryData = async () => {
    let schemeCatArr = [];
    let schemeCat = await scheme_subcategory_model_1.SchemeSubcategory.findAll({
        where: {
            isIndex: true
        }
    });
    for (let item of schemeCat) {
        schemeCatArr.push(item.Id);
    }
    return schemeCatArr;
};
const createAdminFilterForInvester = (body) => {
    return admin_fund_filter_model_1.AdminFundExploreFilter.create(body);
};
exports.createAdminFilterForInvester = createAdminFilterForInvester;
const findAdminFilterForInvester = () => {
    return admin_fund_filter_model_1.AdminFundExploreFilter.findOne();
};
exports.findAdminFilterForInvester = findAdminFilterForInvester;
const updateAdminFilterForInvester = (body, id) => {
    return admin_fund_filter_model_1.AdminFundExploreFilter.update(body, {
        where: {
            id: id
        }
    });
};
exports.updateAdminFilterForInvester = updateAdminFilterForInvester;

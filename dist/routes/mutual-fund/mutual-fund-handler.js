"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.findByISINNo = exports.getSchemeDataByAMCId = exports.getFundManagerDataById = exports.getSchemeByIds = exports.getAllFundManagerList = exports.getSchemeByAMCId = exports.getTopAMCList = exports.getAllAMCList = exports.getNewFundOfferList = exports.getAllSchemeList = exports.getTopSchemeListBySubCatId = exports.findSubCategoryAvg = exports.findCategoryAvg = exports.getTopSchemeListByCatId = exports.getTopPerformingSchemeList = void 0;
const sequelize_1 = require("sequelize");
const init_control_db_1 = require("../../db/core/init-control-db");
const control_db_1 = __importDefault(require("../../db/core/control-db"));
const { MakeQuery } = require("../../services/model-service");
const getTopPerformingSchemeList = () => {
    return init_control_db_1.SchemePerformance.findAll({
        where: {
            Return1yr: {
                [sequelize_1.Op.not]: null,
            },
        },
        order: [["Return1yr", "DESC"]],
        limit: 5,
        include: [
            {
                model: init_control_db_1.SchemeMaster,
                where: {
                    scheme_type: "R",
                    option_id: 1,
                },
                attributes: ["id", "ms_fullname", "name", "riskLevel"],
                include: [
                    {
                        model: init_control_db_1.SchemeCategory,
                        attributes: ["ID", "Name"],
                    },
                    {
                        model: init_control_db_1.SchemeSubcategory,
                        attributes: ["Id", "Name"],
                    },
                ],
            },
        ],
    });
};
exports.getTopPerformingSchemeList = getTopPerformingSchemeList;
const getTopSchemeListByCatId = (catId) => {
    return init_control_db_1.SchemePerformance.findAll({
        where: {
            Return1yr: {
                [sequelize_1.Op.not]: null,
            },
        },
        order: [["Return1yr", "DESC"]],
        limit: 5,
        include: [
            {
                model: init_control_db_1.SchemeMaster,
                where: {
                    categoryid: catId,
                    scheme_type: "R",
                    option_id: 1,
                },
                attributes: ["id", "ms_fullname", "name", "riskLevel", "schemeISIN"],
                include: [
                    {
                        model: init_control_db_1.SchemeCategory,
                        attributes: ["ID", "Name"],
                    },
                    {
                        model: init_control_db_1.SchemeSubcategory,
                        attributes: ["Id", "Name"],
                    },
                ],
            },
        ],
    });
};
exports.getTopSchemeListByCatId = getTopSchemeListByCatId;
const findCategoryAvg = (id) => {
    return init_control_db_1.SchemePerformance.findAll({
        attributes: [
            [(0, sequelize_1.fn)("AVG", (0, sequelize_1.col)("Return1yr")), "Return1yrAVG"],
            [(0, sequelize_1.col)("SchemeMaster.categoryid"), "categoryid"], // include it!
        ],
        include: [
            {
                model: init_control_db_1.SchemeMaster,
                attributes: [],
                where: {
                    categoryid: id,
                    scheme_type: "R",
                    option_id: 1,
                },
            },
        ],
        group: ["SchemeMaster.categoryid"], // ✅ this solves it!
        raw: true,
    });
};
exports.findCategoryAvg = findCategoryAvg;
const findSubCategoryAvg = (id) => {
    return init_control_db_1.SchemePerformance.findAll({
        attributes: [
            [(0, sequelize_1.fn)("AVG", (0, sequelize_1.col)("Returns3yr")), "Returns3yrAVG"],
            [(0, sequelize_1.col)("SchemeMaster.subcategory_id"), "subcategory_id"], // include it!
        ],
        include: [
            {
                model: init_control_db_1.SchemeMaster,
                attributes: [],
                where: {
                    subcategory_id: id,
                    scheme_type: "R",
                    option_id: 1,
                },
            },
        ],
        group: ["SchemeMaster.subcategory_id"], // ✅ this solves it!
        raw: true,
    });
};
exports.findSubCategoryAvg = findSubCategoryAvg;
const getTopSchemeListBySubCatId = (id) => {
    return init_control_db_1.SchemePerformance.findAll({
        where: {
            Returns3yr: {
                [sequelize_1.Op.not]: null,
            },
        },
        attributes: ["id", "scheme_id", "Returns3yr"],
        order: [["Returns3yr", "DESC"]],
        limit: 3,
        include: [
            {
                model: init_control_db_1.SchemeMaster,
                where: {
                    subcategory_id: id,
                    scheme_type: "R",
                    option_id: 1,
                },
                attributes: ["id", "ms_fullname", "name", "riskLevel"],
            },
        ],
    });
};
exports.getTopSchemeListBySubCatId = getTopSchemeListBySubCatId;
const getAllSchemeList = (id, query) => {
    const { limit, offset, modelOption, orderBy, attributes, forExcel } = MakeQuery({
        query: query,
        Model: init_control_db_1.SchemeMaster,
    });
    let customQuery = query.filters ? JSON.parse(query.filters) : query.filters;
    if (customQuery) {
        if (customQuery.subCategory) {
            modelOption.push({
                categoryid: id,
                subcategory_id: { [sequelize_1.Op.in]: customQuery.subCategory },
                scheme_type: "R",
                option_id: 1,
            });
        }
    }
    modelOption.push({
        categoryid: id,
        scheme_type: "R",
        option_id: 1,
    });
    let includeOption = [
        // {
        //     model: SchemeCategory,
        //     attributes: ["ID", "Name"],
        // },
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
    ];
    if (forExcel) {
        return init_control_db_1.SchemeMaster.findAll({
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
            order: orderBy,
            include: includeOption,
        });
    }
    else {
        return init_control_db_1.SchemeMaster.findAndCountAll({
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
            include: includeOption,
            order: orderBy,
            limit,
            offset,
        });
    }
};
exports.getAllSchemeList = getAllSchemeList;
const getNewFundOfferList = (query) => {
    let modelOption = [];
    if (query.search) {
        modelOption.push({
            name: {
                [sequelize_1.Op.like]: `%${query.search}%`,
            },
            nfo_end_date: {
                [sequelize_1.Op.gte]: new Date(),
            },
            scheme_type: "R",
            option_id: 1,
        });
    }
    else {
        modelOption.push({
            nfo_end_date: {
                [sequelize_1.Op.gte]: new Date(),
            },
            scheme_type: "R",
            option_id: 1,
        });
    }
    return init_control_db_1.NFOSchemeMaster.findAll({
        where: modelOption,
        order: [["id", "DESC"]],
    });
};
exports.getNewFundOfferList = getNewFundOfferList;
const getAllAMCList = () => {
    return init_control_db_1.AMCMaster.findAll();
};
exports.getAllAMCList = getAllAMCList;
const getTopAMCList = () => {
    return init_control_db_1.SchemeMaster.findAll({
        where: {
            scheme_type: "R",
            option_id: 1,
        },
        attributes: ["amc_id"],
        group: ["amc_id"],
        order: [["id", "DESC"]],
    });
};
exports.getTopAMCList = getTopAMCList;
const getSchemeByAMCId = (id) => {
    return init_control_db_1.SchemeMaster.findAll({
        where: {
            amc_id: id,
            scheme_type: "R",
            option_id: 1,
        },
        attributes: [
            "amc_id",
            [(0, sequelize_1.fn)("COUNT", (0, sequelize_1.col)("SchemeMaster.id")), "total_schemes"],
            [(0, sequelize_1.fn)("SUM", (0, sequelize_1.col)("SchemePerformances.AUM")), "total_AUM"],
            [(0, sequelize_1.fn)("MAX", (0, sequelize_1.col)("SchemePerformances.AUMDate")), "AUMDate"], //  get latest AUMDate only
        ],
        include: [
            {
                model: init_control_db_1.SchemePerformance,
                // attributes: ["id", "scheme_id", "AUM", "AUMDate"]
                attributes: [],
            },
        ],
        group: ["SchemeMaster.amc_id"],
        raw: true,
    });
};
exports.getSchemeByAMCId = getSchemeByAMCId;
const getAllFundManagerList = () => {
    return init_control_db_1.FundManagersMaster.findAll({
        attributes: [
            "manager_id",
            "manager_name",
            "manager_exp",
            "manager_education",
        ],
        include: [
            {
                model: init_control_db_1.SchemeFundManager,
                attributes: [
                    "scheme_manager_id",
                    "scheme_isin",
                    "manager_id",
                    "lead_manager",
                ],
                // where: {
                //     lead_manager: "Lead"
                // },
                include: [
                    {
                        model: init_control_db_1.SchemeMaster,
                        where: {
                            scheme_type: "R",
                            option_id: 1,
                        },
                        attributes: ["id", "ms_fullname", "name", "riskLevel"],
                        include: [
                            {
                                model: init_control_db_1.SchemePerformance,
                                attributes: ["id", "scheme_id", "AUM", "Returns3yr"],
                            },
                        ],
                    },
                ],
            },
        ],
    });
};
exports.getAllFundManagerList = getAllFundManagerList;
const getSchemeByIds = (Ids) => {
    return init_control_db_1.SchemeMaster.findAll({
        where: {
            id: { [sequelize_1.Op.in]: Ids },
            scheme_type: "R",
            option_id: 1,
        },
        attributes: [
            [(0, sequelize_1.fn)("COUNT", (0, sequelize_1.col)("SchemeMaster.id")), "total_schemes"],
            [(0, sequelize_1.fn)("SUM", (0, sequelize_1.col)("SchemePerformances.AUM")), "total_AUM"],
            [(0, sequelize_1.fn)("AVG", (0, sequelize_1.col)("Returns5yr")), "Returns5yr_AVG"],
        ],
        include: [
            {
                model: init_control_db_1.SchemePerformance,
                // attributes: ["id", "scheme_id", "AUM", "AUMDate"]
                attributes: [],
            },
        ],
        raw: true,
    });
};
exports.getSchemeByIds = getSchemeByIds;
const getFundManagerDataById = (id) => {
    return init_control_db_1.FundManagersMaster.findOne({
        where: {
            manager_id: id,
        },
        attributes: [
            "manager_id",
            "manager_name",
            "manager_exp",
            "manager_education",
            "manager_biography",
        ],
        include: [
            {
                model: init_control_db_1.SchemeFundManager,
                attributes: [
                    "scheme_manager_id",
                    "scheme_isin",
                    "manager_id",
                    "lead_manager",
                    "manager_startdate",
                ],
                order: [["manager_startdate", "ASC"]],
                // where: {
                //     lead_manager: "Lead"
                // },
                include: [
                    {
                        model: init_control_db_1.SchemeMaster,
                        // order: [["inception_date", "ASC"]],
                        where: {
                            scheme_type: "R",
                            option_id: 1,
                        },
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
                        ],
                    },
                ],
            },
        ],
    });
};
exports.getFundManagerDataById = getFundManagerDataById;
const getSchemeDataByAMCId = (categoryId, id, query) => {
    const { limit, offset, modelOption, orderBy, attributes, forExcel } = MakeQuery({
        query: query,
        Model: init_control_db_1.SchemeMaster,
    });
    let customQuery = query.filters ? JSON.parse(query.filters) : query.filters;
    if (customQuery) {
        if (customQuery.subCategory) {
            modelOption.push({
                amc_id: id,
                scheme_type: "R",
                option_id: 1,
                categoryid: categoryId,
                subcategory_id: { [sequelize_1.Op.in]: customQuery.subCategory },
            });
        }
    }
    modelOption.push({
        amc_id: id,
        scheme_type: "R",
        option_id: 1,
        categoryid: categoryId,
    });
    let includeOption = [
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
            attributes: [
                "id",
                "Name",
                "amc_reg_name",
                "amc_logo",
                "office_address",
                "city",
                "contact",
                "fax",
                "website",
                "amc_registrar",
            ],
        },
    ];
    if (forExcel) {
        return init_control_db_1.SchemeMaster.findAll({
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
            order: orderBy,
            include: includeOption,
        });
    }
    else {
        return init_control_db_1.SchemeMaster.findAndCountAll({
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
            include: includeOption,
            order: orderBy,
            limit,
            offset,
        });
    }
};
exports.getSchemeDataByAMCId = getSchemeDataByAMCId;
const findByISINNo = async (pri_isin) => {
    if (!pri_isin || pri_isin.trim() === "") {
        throw new Error("ISIN is required");
    }
    const query = `
      SELECT min_amt FROM vw_mfu_scheme_master_threshold
      WHERE pri_isin = :pri_isin AND txn_type = 'B'
      
    `;
    try {
        const results = await control_db_1.default.query(query, {
            replacements: { pri_isin: pri_isin.trim().toUpperCase() },
            type: sequelize_1.QueryTypes.SELECT,
        });
        // console.log(`Found ${results.length} records for ISIN: ${pri_isin}`);
        return results;
    }
    catch (error) {
        console.error(`Error searching by ISIN ${pri_isin}:`, error);
        throw new Error(`Failed to search by ISIN: ${error.message}`);
    }
};
exports.findByISINNo = findByISINNo;

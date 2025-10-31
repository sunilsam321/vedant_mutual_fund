"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllGoalPlanAllocationSIP = exports.getAllGoalPlanAllocationLumpsum = exports.getGoalPlanDataById = exports.deleteGoalplanData = exports.deleteGoalPlanUserAllocData = exports.getCustomGoalType = exports.getCustomCatWiseSchemeData = exports.getGoalPlanWiseSchemeData = exports.deleteGoalPlanAllocLumpsum = exports.deleteGoalPlanAllocSIP = exports.updateGoalPlanData = exports.getGoalPlanById = exports.getAllGoalPlanList = exports.addGoalPlanUseAlloc = exports.addGoalPlanAllocLumpsum = exports.addGoalPlanAllocSIP = exports.addGoalPlanData = exports.findSuggestedSchemeWithoutIdList = exports.findSuggestedSchemeList = exports.getRiskCatWiseSchemeData = exports.checkGoalTypeName = exports.updateGoalTypeData = exports.deleteGoalPlan = exports.deleteGoalPlanAllocData = exports.findGoalPlanAlloc = exports.addGoalPlanAllocData = exports.addGoalTypeData = exports.getAllGoalType = void 0;
const sequelize_1 = require("sequelize");
const init_control_db_1 = require("../../db/core/init-control-db");
const getAllGoalType = () => {
    return init_control_db_1.GoalType.findAll({
        where: {
            isActive: true,
        },
        include: [
            {
                model: init_control_db_1.GoalPlanAlloc,
                include: [
                    {
                        model: init_control_db_1.RiskCategory,
                        attributes: ["id", "risk_type"],
                    },
                    {
                        model: init_control_db_1.SchemeCategory,
                        attributes: ["ID", "Name"],
                    },
                    {
                        model: init_control_db_1.SchemeSubcategory,
                        attributes: ["Id", "category_id", "Name"],
                    },
                    {
                        model: init_control_db_1.SchemeMaster,
                        attributes: ["id", "ms_fullname", "name", "amc_id"],
                        include: [
                            {
                                model: init_control_db_1.AMCMaster
                            }
                        ]
                    },
                ],
            },
        ],
    });
};
exports.getAllGoalType = getAllGoalType;
const addGoalTypeData = (body, t) => {
    return init_control_db_1.GoalType.create(body, { transaction: t });
};
exports.addGoalTypeData = addGoalTypeData;
const addGoalPlanAllocData = (body, t) => {
    return init_control_db_1.GoalPlanAlloc.create(body, { transaction: t });
};
exports.addGoalPlanAllocData = addGoalPlanAllocData;
const findGoalPlanAlloc = (params) => {
    return init_control_db_1.GoalPlanAlloc.findAll({
        where: {
            goal_id: params.id,
        },
    });
};
exports.findGoalPlanAlloc = findGoalPlanAlloc;
const deleteGoalPlanAllocData = (ids, t) => {
    return init_control_db_1.GoalPlanAlloc.destroy({
        where: {
            id: { [sequelize_1.Op.in]: ids },
        },
        transaction: t,
    });
};
exports.deleteGoalPlanAllocData = deleteGoalPlanAllocData;
const deleteGoalPlan = (params, t) => {
    return init_control_db_1.GoalType.destroy({
        where: {
            id: params.id,
        },
        transaction: t,
    });
};
exports.deleteGoalPlan = deleteGoalPlan;
const updateGoalTypeData = (body, params, t) => {
    return init_control_db_1.GoalType.update(body, {
        where: {
            id: params.id,
        },
        transaction: t,
    });
};
exports.updateGoalTypeData = updateGoalTypeData;
//for check unique role name
const checkGoalTypeName = (body, params) => {
    const { goal_name } = body;
    //for update time
    if (params && params.id) {
        return init_control_db_1.GoalType.findOne({
            where: { goal_name, id: { [sequelize_1.Op.ne]: params.id } },
            raw: true,
        });
        // for add time
    }
    else {
        return init_control_db_1.GoalType.findOne({
            where: { goal_name },
            raw: true,
        });
    }
};
exports.checkGoalTypeName = checkGoalTypeName;
const getRiskCatWiseSchemeData = (params) => {
    return init_control_db_1.GoalPlanAlloc.findAll({
        where: {
            risk_category_id: params.id,
            goal_id: params.goal_type_id,
        },
        attributes: [
            "id",
            "goal_id",
            "risk_category_id",
            "scheme_cate_id",
            "scheme_subcate_id",
            "scheme_id",
            "weightage",
        ],
        include: [
            {
                model: init_control_db_1.GoalType,
                attributes: ["id", "goal_name"],
            },
            {
                model: init_control_db_1.RiskCategory,
                attributes: ["id", "risk_type"],
            },
            {
                model: init_control_db_1.SchemeCategory,
                attributes: ["ID", "Name"],
            },
            {
                model: init_control_db_1.SchemeSubcategory,
                attributes: ["Id", "category_id", "Name"],
            },
            {
                model: init_control_db_1.SchemeMaster,
                attributes: ["id", "ms_fullname", "name", "schemeISIN"],
                include: [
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
    });
};
exports.getRiskCatWiseSchemeData = getRiskCatWiseSchemeData;
const findSuggestedSchemeList = (body) => {
    return init_control_db_1.SchemeMaster.findAll({
        where: {
            subcategory_id: body.subcategory_id,
            scheme_type: "R",
            option_id: 1,
        },
        limit: 3,
        order: [["overall_score", "DESC"]],
        include: [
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
            ///////////////////   modal pending      /////////////////
            // { model: BseLumpsumParam },
            // { model: bseSipParam , where :{frequency : { [Op.like]: '%MONTHLY%' }} },
        ],
    });
};
exports.findSuggestedSchemeList = findSuggestedSchemeList;
const findSuggestedSchemeWithoutIdList = (body) => {
    let tblName;
    if (body.sort) {
        if (Object.keys(body.sort)[0] == "OverallRating" ||
            Object.keys(body.sort)[0] == "AUM" ||
            Object.keys(body.sort)[0] == "Return1mth" ||
            Object.keys(body.sort)[0] == "Return3mth" ||
            Object.keys(body.sort)[0] == "Return6mth") {
            tblName = init_control_db_1.SchemePerformance;
        }
    }
    return init_control_db_1.SchemeMaster.findAll({
        where: {
            [sequelize_1.Op.and]: [
                {
                    subcategory_id: body.subcategory_id,
                    inception_age: {
                        [sequelize_1.Op.gte]: 3,
                    },
                    iscloseended: false,
                    id: { [sequelize_1.Op.ne]: body.currentSchemeId },
                    scheme_type: "R",
                    option_id: 1,
                },
            ],
        },
        limit: 10,
        order: body.sort
            ? tblName == "" || tblName == undefined
                ? Object.keys(body.sort)[0] == "name"
                    ? [
                        [Object.keys(body.sort)[0], body.sort[Object.keys(body.sort)[0]]],
                        ["overall_score", "DESC"],
                    ]
                    : [
                        [Object.keys(body.sort)[0], body.sort[Object.keys(body.sort)[0]]],
                        ["name", "ASC"],
                    ]
                : [
                    [
                        tblName,
                        Object.keys(body.sort)[0],
                        body.sort[Object.keys(body.sort)[0]],
                    ],
                    ["name", "ASC"],
                ]
            : [
                ["overall_score", "DESC"],
                ["name", "ASC"],
            ],
        include: [
            {
                model: init_control_db_1.SchemePerformance,
                where: {
                    [sequelize_1.Op.and]: [
                        { Returns3yr: { [sequelize_1.Op.ne]: null } },
                        { Returns5yr: { [sequelize_1.Op.ne]: null } },
                        {
                            Return1yr: { [sequelize_1.Op.ne]: null },
                        },
                    ],
                },
                required: true,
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
            /////////////    modal pending     //////////////////
            // { model: BseLumpsumParam },
            // { model: bseSipParam , where: {min_installment_amount : {[Op.gte] : sip_amount  } ,  frequency : { [Op.like]: '%MONTHLY%' }} },
        ],
    });
};
exports.findSuggestedSchemeWithoutIdList = findSuggestedSchemeWithoutIdList;
const addGoalPlanData = (body, t) => {
    return init_control_db_1.GoalPlan.create(body, { transaction: t });
};
exports.addGoalPlanData = addGoalPlanData;
const addGoalPlanAllocSIP = (body, t) => {
    return init_control_db_1.GoalPlanAllocationSIP.bulkCreate(body, { transaction: t });
};
exports.addGoalPlanAllocSIP = addGoalPlanAllocSIP;
const addGoalPlanAllocLumpsum = (body, t) => {
    return init_control_db_1.GoalPlanAllocationLumpsum.bulkCreate(body, { transaction: t });
};
exports.addGoalPlanAllocLumpsum = addGoalPlanAllocLumpsum;
const addGoalPlanUseAlloc = (body, t) => {
    return init_control_db_1.GoalPlanUserAlloc.bulkCreate(body, { transaction: t });
};
exports.addGoalPlanUseAlloc = addGoalPlanUseAlloc;
const getAllGoalPlanList = (user_id) => {
    return init_control_db_1.GoalPlan.findAll({
        where: { user_id: user_id },
        include: [
            {
                model: init_control_db_1.GoalPlanUserAlloc,
                include: [{ model: init_control_db_1.SchemeSubcategory }, { model: init_control_db_1.SchemeMaster }],
            },
            { model: init_control_db_1.GoalType },
        ],
    });
};
exports.getAllGoalPlanList = getAllGoalPlanList;
const getGoalPlanById = (body, t) => {
    return init_control_db_1.GoalPlan.findOne({
        where: { user_id: body.user_id, id: body.goal_plan_id },
        transaction: t,
    });
};
exports.getGoalPlanById = getGoalPlanById;
const updateGoalPlanData = (body, t) => {
    return init_control_db_1.GoalPlan.update(body.rest, {
        where: { user_id: body.user_id, id: body.goal_plan_id },
        transaction: t,
    });
};
exports.updateGoalPlanData = updateGoalPlanData;
const deleteGoalPlanAllocSIP = (id, t) => {
    return init_control_db_1.GoalPlanAllocationSIP.destroy({
        where: { goal_plan_id: id },
        transaction: t,
    });
};
exports.deleteGoalPlanAllocSIP = deleteGoalPlanAllocSIP;
const deleteGoalPlanAllocLumpsum = (id, t) => {
    return init_control_db_1.GoalPlanAllocationLumpsum.destroy({
        where: { goal_plan_id: id },
        transaction: t,
    });
};
exports.deleteGoalPlanAllocLumpsum = deleteGoalPlanAllocLumpsum;
const getGoalPlanWiseSchemeData = (params) => {
    return init_control_db_1.GoalPlanUserAlloc.findAll({
        where: {
            goal_plan_id: params.id,
        },
        attributes: [
            "id",
            "goal_plan_id",
            "risk_category_id",
            "scheme_cate_id",
            "scheme_subcate_id",
            "scheme_id",
            "weightage",
        ],
        include: [
            // {
            //     model: GoalType,
            //     attributes: ["id", "goal_name"]
            // },
            {
                model: init_control_db_1.GoalPlan,
                attributes: ["id", "goal_type_id", "goal_label"],
                include: [
                    {
                        model: init_control_db_1.GoalPlanAllocationSIP,
                        attributes: ["id", "goal_plan_id", "scheme_id", "sip_amount"],
                    },
                    {
                        model: init_control_db_1.GoalPlanAllocationLumpsum,
                        attributes: ["id", "goal_plan_id", "scheme_id", "lumpsum_amount"],
                    },
                ],
            },
            {
                model: init_control_db_1.RiskCategory,
                attributes: ["id", "risk_type"],
            },
            {
                model: init_control_db_1.SchemeCategory,
                attributes: ["ID", "Name"],
            },
            {
                model: init_control_db_1.SchemeSubcategory,
                attributes: ["Id", "category_id", "Name"],
            },
            {
                model: init_control_db_1.SchemeMaster,
                attributes: ["id", "ms_fullname", "name", "schemeISIN"],
                include: [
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
    });
};
exports.getGoalPlanWiseSchemeData = getGoalPlanWiseSchemeData;
const getCustomCatWiseSchemeData = (params) => {
    return init_control_db_1.GoalPlanAlloc.findAll({
        where: {
            risk_category_id: params.id,
            goal_id: params.goal_type_id,
        },
        attributes: [
            "id",
            "goal_id",
            "risk_category_id",
            "scheme_cate_id",
            "scheme_subcate_id",
            "scheme_id",
            "weightage",
        ],
        include: [
            {
                model: init_control_db_1.GoalType,
                attributes: ["id", "goal_name"],
            },
            {
                model: init_control_db_1.RiskCategory,
                attributes: ["id", "risk_type"],
            },
            {
                model: init_control_db_1.SchemeCategory,
                attributes: ["ID", "Name"],
            },
            {
                model: init_control_db_1.SchemeSubcategory,
                attributes: ["Id", "category_id", "Name"],
            },
            {
                model: init_control_db_1.SchemeMaster,
                attributes: ["id", "ms_fullname", "name"],
                include: [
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
    });
};
exports.getCustomCatWiseSchemeData = getCustomCatWiseSchemeData;
const getCustomGoalType = () => {
    return init_control_db_1.GoalType.findOne({
        where: {
            isActive: true,
            goal_name: "Custom",
        },
    });
};
exports.getCustomGoalType = getCustomGoalType;
const deleteGoalPlanUserAllocData = (goalPlanId, t) => {
    return init_control_db_1.GoalPlanUserAlloc.destroy({
        where: { goal_plan_id: goalPlanId },
        transaction: t,
    });
};
exports.deleteGoalPlanUserAllocData = deleteGoalPlanUserAllocData;
const deleteGoalplanData = (body, t) => {
    return init_control_db_1.GoalPlan.destroy({
        where: { user_id: body.user_id, id: body.goal_plan_id },
        transaction: t,
    });
};
exports.deleteGoalplanData = deleteGoalplanData;
const getGoalPlanDataById = (params) => {
    return init_control_db_1.GoalPlan.findOne({
        where: {
            id: params.id,
        },
        include: [
            {
                model: init_control_db_1.GoalType,
            },
            {
                model: init_control_db_1.GoalPlanUserAlloc,
                include: [
                    {
                        model: init_control_db_1.RiskCategory,
                        attributes: ["id", "risk_type"],
                    },
                    {
                        model: init_control_db_1.SchemeCategory,
                        attributes: ["ID", "Name"],
                    },
                    {
                        model: init_control_db_1.SchemeSubcategory,
                        attributes: ["Id", "category_id", "Name"],
                    },
                    {
                        model: init_control_db_1.SchemeMaster,
                        attributes: ["id", "ms_fullname", "name"],
                        include: [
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
exports.getGoalPlanDataById = getGoalPlanDataById;
const getAllGoalPlanAllocationLumpsum = (id) => {
    return init_control_db_1.GoalPlanAllocationLumpsum.findAll({
        where: { goal_plan_id: id },
        include: [
            {
                model: init_control_db_1.GoalPlan,
                include: [
                    {
                        model: init_control_db_1.GoalPlanUserAlloc,
                        include: [{ model: init_control_db_1.SchemeSubcategory }, { model: init_control_db_1.SchemeCategory }],
                    },
                    { model: init_control_db_1.GoalType },
                ],
            },
        ],
    });
};
exports.getAllGoalPlanAllocationLumpsum = getAllGoalPlanAllocationLumpsum;
const getAllGoalPlanAllocationSIP = (id) => {
    return init_control_db_1.GoalPlanAllocationSIP.findAll({
        where: { goal_plan_id: id },
        include: [
            {
                model: init_control_db_1.GoalPlan,
                include: [
                    {
                        model: init_control_db_1.GoalPlanUserAlloc,
                        include: [{ model: init_control_db_1.SchemeSubcategory }, { model: init_control_db_1.SchemeCategory }],
                    },
                    { model: init_control_db_1.GoalType },
                ],
            },
        ],
    });
};
exports.getAllGoalPlanAllocationSIP = getAllGoalPlanAllocationSIP;

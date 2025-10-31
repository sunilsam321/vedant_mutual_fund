"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findInvestorRiskCategory = exports.getAllRiskCategory = exports.getRiskCategoryById = exports.getRiskProfileInvestorByUserId = exports.addUserRiskProfile = exports.addBulkUserProfileDetail = exports.deleteUserProfileDetail = exports.updateUserRiskProfile = exports.getUserRiskProfileById = exports.getRiskCategoryByTotalPoint = exports.getAllRiskQuestion = void 0;
const sequelize_1 = require("sequelize");
const init_control_db_1 = require("../../db/core/init-control-db");
const getAllRiskQuestion = () => {
    return init_control_db_1.RiskProfileQuestion.findAll({
        include: [
            {
                model: init_control_db_1.RiskProfileAnswer,
                separate: true,
                order: [["id", "ASC"]]
            },
            {
                model: init_control_db_1.UserRiskProfileDetail,
                where: {
                    userId: 1,
                },
                required: false,
            },
        ],
        order: [["seqNumber", "ASC"]],
    });
};
exports.getAllRiskQuestion = getAllRiskQuestion;
const getRiskCategoryByTotalPoint = (totalPoints) => {
    return init_control_db_1.RiskCategory.findOne({
        where: {
            [sequelize_1.Op.and]: [
                {
                    from_score: {
                        [sequelize_1.Op.lte]: totalPoints,
                    },
                },
                {
                    to_score: {
                        [sequelize_1.Op.gte]: totalPoints,
                    },
                },
            ],
        },
    });
};
exports.getRiskCategoryByTotalPoint = getRiskCategoryByTotalPoint;
const getUserRiskProfileById = (userId) => {
    return init_control_db_1.UserRiskProfile.findOne({
        where: {
            userId: userId
        }
    });
};
exports.getUserRiskProfileById = getUserRiskProfileById;
const updateUserRiskProfile = (body, userId, t) => {
    return init_control_db_1.UserRiskProfile.update(body, {
        where: { userId: userId },
        transaction: t,
        returning: true
    });
};
exports.updateUserRiskProfile = updateUserRiskProfile;
// export const updateInvestorRegistration = (id: any, userId: any, t: any) => {
//     return InvestorRegistration.update({ risk_category_id: id },
//         {
//             where: {
//                 user_id: userId,
//             },
//             transaction: t,
//         })
// }
const deleteUserProfileDetail = (userId, t) => {
    return init_control_db_1.UserRiskProfileDetail.destroy({
        where: { userId },
        transaction: t,
    });
};
exports.deleteUserProfileDetail = deleteUserProfileDetail;
const addBulkUserProfileDetail = (answer, t) => {
    return init_control_db_1.UserRiskProfileDetail.bulkCreate(answer, { transaction: t });
};
exports.addBulkUserProfileDetail = addBulkUserProfileDetail;
const addUserRiskProfile = (body, t) => {
    return init_control_db_1.UserRiskProfile.create(body, { transaction: t });
};
exports.addUserRiskProfile = addUserRiskProfile;
const getRiskProfileInvestorByUserId = (id) => {
    return init_control_db_1.UserRiskProfile.findOne({
        where: {
            userId: id
        },
        include: [{ model: init_control_db_1.RiskCategory }],
    });
};
exports.getRiskProfileInvestorByUserId = getRiskProfileInvestorByUserId;
const getRiskCategoryById = (params) => {
    return init_control_db_1.RiskCategory.findOne({
        where: {
            id: params?.id
        },
    });
};
exports.getRiskCategoryById = getRiskCategoryById;
const getAllRiskCategory = () => {
    return init_control_db_1.RiskCategory.findAll({
        where: {
            isActive: true
        }
    });
};
exports.getAllRiskCategory = getAllRiskCategory;
const findInvestorRiskCategory = (user_id) => {
    return init_control_db_1.UserRiskProfile.findOne({
        attributes: ["riskProfileId"],
        include: [
            {
                model: init_control_db_1.Users,
                required: true,
                where: {
                    id: user_id,
                },
            },
        ],
    });
};
exports.findInvestorRiskCategory = findInvestorRiskCategory;

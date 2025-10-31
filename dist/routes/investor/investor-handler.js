"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findInvestorsByPartnerId = exports.destroyUserMapping = exports.investorMappingUpdate = exports.deleteInvestor = exports.findFamilyHeadList = exports.findRMRegistrationData = exports.updateRMRegistrationData = exports.findRMPartnerMapping = exports.findRMInvestorMapping = exports.findRMPartner = exports.findRMInvestorRegistration = exports.updateUserRegistration = exports.updateIvestor = exports.getAllRMList = exports.getAllPartnerList = exports.getAllFamilyHeadList = exports.getAllInvestorListWithCan = exports.getAllInvestorList = exports.getInvestorUserDetailByUserId = exports.getBasicUserDetailByUserId = void 0;
const sequelize_1 = require("sequelize");
const init_control_db_1 = require("../../db/core/init-control-db");
const constant_1 = require("../../utils/constant");
const { MakeQuery } = require("../../services/model-service");
const getBasicUserDetailByUserId = (investor_id) => {
    return init_control_db_1.InvestorRegistration.findOne({
        where: { id: investor_id },
        include: [
            {
                model: init_control_db_1.InvestorRegistration,
                as: "GroupMemmber",
                include: [
                    {
                        model: init_control_db_1.AddressDetail,
                        attributes: ["id", "investor_id", "address1"],
                    },
                ],
            },
            {
                model: init_control_db_1.AddressDetail,
                attributes: ["id", "investor_id", "address1"],
            },
        ],
        order: [["id", "asc"]],
    });
};
exports.getBasicUserDetailByUserId = getBasicUserDetailByUserId;
const getInvestorUserDetailByUserId = (user_id) => {
    return init_control_db_1.InvestorCart.findAll({
        where: {
            user_id: user_id,
        },
        include: [
            {
                model: init_control_db_1.SchemeMaster,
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
exports.getInvestorUserDetailByUserId = getInvestorUserDetailByUserId;
const getAllInvestorList = (query) => {
    const { limit, offset, modelOption, orderBy, attributes, forExcel } = MakeQuery({
        query: query,
        Model: init_control_db_1.InvestorRegistration,
    });
    const userTypeData = query?.user?.userTypeData;
    if (userTypeData) {
        if (userTypeData.RM) {
            modelOption.push({ rm_id: userTypeData.RM.id });
        }
        if (userTypeData.partner) {
            modelOption.push({ partner_id: userTypeData.partner.regId });
        }
    }
    let customFilter = query.filters ? JSON.parse(query.filters) : query.filters;
    let modelOption2 = [];
    if (customFilter) {
        if (customFilter.dob) {
            const stepFromIndex = modelOption.findIndex((item) => {
                return "dob" in item;
            });
            if (stepFromIndex > -1) {
                modelOption.splice(stepFromIndex, 1);
            }
            modelOption.push({
                dob: customFilter.dob,
            });
        }
        if (customFilter["TaxStatus.status"]) {
            const stepFromIndex = modelOption.findIndex((item) => {
                return "TaxStatus.status" in item;
            });
            if (stepFromIndex > -1) {
                modelOption.splice(stepFromIndex, 1);
            }
            modelOption2.push({
                status: { [sequelize_1.Op.like]: `%${customFilter["TaxStatus.status"]}%` },
            });
        }
    }
    else {
        modelOption.push({
            isDelete: false,
        });
    }
    if (query.filters && customFilter.isDelete == true) {
        // modelOption.push({ isDelete: true });
    }
    // if (query.filters && customFilter.isDelete == false) {
    //   modelOption.push({ isDelete: false });
    // }
    let includeOption = [
        {
            model: init_control_db_1.InvestorRegistration,
            as: "GroupLeader",
            // separate: true,
            attributes: ["id", "name", "group_leader_id"],
        },
        {
            model: init_control_db_1.Gender,
            attributes: ["id", "gender"],
        },
        {
            model: init_control_db_1.TaxStatus,
            where: customFilter ? modelOption2 : null,
            required: false,
            attributes: ["id", "status"],
        },
        {
            model: init_control_db_1.UserRegistration,
            attributes: ["regId", "adhaarName"],
        },
        {
            model: init_control_db_1.RMRegistration,
            attributes: ["id", "Name"],
        },
    ];
    console.log("modelOption", modelOption);
    if (forExcel) {
        return init_control_db_1.InvestorRegistration.findAll({
            where: modelOption,
            attributes,
            include: includeOption,
            order: orderBy,
            raw: true,
        });
    }
    else {
        return init_control_db_1.InvestorRegistration.findAndCountAll({
            where: modelOption,
            attributes,
            include: includeOption,
            order: orderBy,
            raw: true,
            limit,
            offset,
            distinct: true,
            subQuery: false,
        });
    }
};
exports.getAllInvestorList = getAllInvestorList;
//added by rakesh sinha on dated 29-08-2025
const getAllInvestorListWithCan = (query) => {
    const { limit, offset, modelOption, orderBy, attributes, forExcel } = MakeQuery({
        query: query,
        Model: init_control_db_1.InvestorRegistration,
    });
    const userTypeData = query?.user?.userTypeData;
    if (userTypeData) {
        if (userTypeData.RM) {
            modelOption.push({ rm_id: userTypeData.RM.id });
        }
        if (userTypeData.partner) {
            modelOption.push({ partner_id: userTypeData.partner.regId });
        }
    }
    let customFilter = query.filters ? JSON.parse(query.filters) : query.filters;
    let modelOption2 = [];
    if (customFilter) {
        if (customFilter.dob) {
            const stepFromIndex = modelOption.findIndex((item) => {
                return "dob" in item;
            });
            if (stepFromIndex > -1) {
                modelOption.splice(stepFromIndex, 1);
            }
            modelOption.push({
                dob: customFilter.dob,
            });
        }
        if (customFilter["TaxStatus.status"]) {
            const stepFromIndex = modelOption.findIndex((item) => {
                return "TaxStatus.status" in item;
            });
            if (stepFromIndex > -1) {
                modelOption.splice(stepFromIndex, 1);
            }
            modelOption2.push({
                status: { [sequelize_1.Op.like]: `%${customFilter["TaxStatus.status"]}%` },
            });
        }
    }
    else {
        modelOption.push({
            isDelete: false,
        });
    }
    if (query.filters && customFilter.isDelete == true) {
        modelOption.push({ isDelete: true });
    }
    if (query.filters && customFilter.isDelete == false) {
        modelOption.push({ isDelete: false });
    }
    let includeOption = [
        {
            model: init_control_db_1.Gender,
            attributes: ["id", "gender"],
        },
        {
            model: init_control_db_1.TaxStatus,
            where: customFilter ? modelOption2 : null,
            required: false,
            attributes: ["id", "status"],
        },
        {
            model: init_control_db_1.InvestorAccountHolding,
        },
    ];
    if (forExcel) {
        return init_control_db_1.InvestorRegistration.findAll({
            where: modelOption,
            attributes,
            include: includeOption,
            order: orderBy,
            raw: true,
        });
    }
    else {
        return init_control_db_1.InvestorRegistration.findAndCountAll({
            where: modelOption,
            attributes,
            include: includeOption,
            order: orderBy,
            limit,
            offset,
            distinct: true,
            subQuery: false,
        });
    }
};
exports.getAllInvestorListWithCan = getAllInvestorListWithCan;
const getAllFamilyHeadList = () => {
    return init_control_db_1.InvestorRegistration.findAll({
        where: {
            group_leader_id: 0,
        },
        attributes: ["id", "name", "partner_id", "rm_id"],
        raw: true,
    });
};
exports.getAllFamilyHeadList = getAllFamilyHeadList;
const getAllPartnerList = () => {
    return init_control_db_1.UserRegistration.findAll({
        where: {
            userCreated: 1,
        },
        attributes: ["regId", "adhaar_name", "rm_id"],
        raw: true,
    });
};
exports.getAllPartnerList = getAllPartnerList;
const getAllRMList = () => {
    return init_control_db_1.RMRegistration.findAll({
        where: {
            isDelete: false,
        },
        attributes: ["id", "Name"],
        raw: true,
    });
};
exports.getAllRMList = getAllRMList;
const updateIvestor = (body, params) => {
    return init_control_db_1.InvestorRegistration.update(body, {
        where: { id: params.id },
    });
};
exports.updateIvestor = updateIvestor;
const updateUserRegistration = (body, id) => {
    return init_control_db_1.UserRegistration.update(body, {
        where: { regId: id },
    });
};
exports.updateUserRegistration = updateUserRegistration;
const findRMInvestorRegistration = (id) => {
    return init_control_db_1.InvestorRegistration.findOne({
        where: { rm_id: id },
    });
};
exports.findRMInvestorRegistration = findRMInvestorRegistration;
const findRMPartner = (id) => {
    return init_control_db_1.UserRegistration.findOne({
        where: { rm_id: id },
    });
};
exports.findRMPartner = findRMPartner;
const findRMInvestorMapping = (id) => {
    return init_control_db_1.RmInvestorMapping.findOne({
        where: { rm_id: id },
    });
};
exports.findRMInvestorMapping = findRMInvestorMapping;
const findRMPartnerMapping = (id) => {
    return init_control_db_1.RmPartnerMapping.findOne({
        where: { rm_id: id },
    });
};
exports.findRMPartnerMapping = findRMPartnerMapping;
const updateRMRegistrationData = (email) => {
    return init_control_db_1.RMRegistration.update({ isDelete: true }, {
        where: { email: email },
    });
};
exports.updateRMRegistrationData = updateRMRegistrationData;
const findRMRegistrationData = (email) => {
    return init_control_db_1.RMRegistration.findOne({
        where: { email: email },
    });
};
exports.findRMRegistrationData = findRMRegistrationData;
const findFamilyHeadList = (params) => {
    return init_control_db_1.InvestorRegistration.findAll({
        where: { group_leader_id: params.id },
        include: [
            {
                model: init_control_db_1.TaxStatus,
                attributes: ["id", "status"],
            },
        ],
    });
};
exports.findFamilyHeadList = findFamilyHeadList;
const deleteInvestor = (params) => {
    return init_control_db_1.InvestorRegistration.update({ isDelete: true }, {
        where: { id: params.id },
    });
};
exports.deleteInvestor = deleteInvestor;
const investorMappingUpdate = (Ids) => {
    return init_control_db_1.InvestorRegistration.update({ group_leader_id: 0 }, {
        where: { id: { [sequelize_1.Op.in]: Ids } },
    });
};
exports.investorMappingUpdate = investorMappingUpdate;
const destroyUserMapping = (id) => {
    return init_control_db_1.UserMapping.destroy({
        where: { role_id: constant_1.ROLE.RM, userType_id: constant_1.USER_TYPE.RM, ref_id: id },
    });
};
exports.destroyUserMapping = destroyUserMapping;
const findInvestorsByPartnerId = (partnerId) => {
    return init_control_db_1.InvestorRegistration.findAll({
        where: {
            partner_id: partnerId,
            isDelete: false
        },
        attributes: ["id", "name", "partner_id"],
        raw: true,
    });
};
exports.findInvestorsByPartnerId = findInvestorsByPartnerId;

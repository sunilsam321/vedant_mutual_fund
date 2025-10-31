"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addPermission = exports.getAllActiveMenu = exports.getAllActiveRole = exports.checkRoleName = exports.deleteRole = exports.updateRole = exports.getMultipleRoleData = exports.getRolebyID = exports.addRole = exports.getAllRole = exports.getAllRoles = void 0;
const { MakeQuery } = require("../../services/model-service");
const sequelize_1 = require("sequelize");
const role_model_1 = require("./role-model");
const menu_model_1 = require("../menu/menu-model");
//roles dropdown api
const getAllRoles = async () => {
    return role_model_1.Role.findAll({
        where: { isActive: true },
    });
};
exports.getAllRoles = getAllRoles;
//for get role filter
const getAllRole = (query) => {
    const { limit, offset, modelOption, orderBy, attributes, forExcel } = MakeQuery({
        query: query,
        Model: role_model_1.Role,
    });
    let modalParam = {};
    if (forExcel) {
        modalParam = {
            where: modelOption,
            attributes,
            order: orderBy,
            raw: true,
        };
        return role_model_1.Role.findAll(modalParam);
    }
    else {
        modalParam = {
            where: modelOption,
            attributes,
            order: orderBy,
            raw: true,
            limit,
            offset,
        };
        return role_model_1.Role.findAndCountAll(modalParam);
    }
};
exports.getAllRole = getAllRole;
//create role
const addRole = async (body) => {
    return role_model_1.Role.create(body);
};
exports.addRole = addRole;
//for get by id
const getRolebyID = (params) => {
    return role_model_1.Role.findOne({
        where: {
            id: params.id,
        },
    });
};
exports.getRolebyID = getRolebyID;
const getMultipleRoleData = (ids) => {
    return role_model_1.Role.findAll({
        where: {
            id: ids
        },
        raw: true
    });
};
exports.getMultipleRoleData = getMultipleRoleData;
//for update role
const updateRole = (body, params) => {
    return role_model_1.Role.update(body, { where: { id: params.id } });
};
exports.updateRole = updateRole;
//for delete role
const deleteRole = (params) => {
    return role_model_1.Role.destroy({
        where: {
            id: params.id,
        },
    });
};
exports.deleteRole = deleteRole;
//for check unique role name
const checkRoleName = (body, params) => {
    const { roleName, id } = body;
    //for update time
    if (params && params.id) {
        return role_model_1.Role.findOne({
            where: { roleName, id: { [sequelize_1.Op.ne]: params.id } },
            raw: true,
        });
        // for add time
    }
    else {
        return role_model_1.Role.findOne({
            where: { roleName },
            raw: true,
        });
    }
};
exports.checkRoleName = checkRoleName;
//for get all role for dropdown
const getAllActiveRole = () => {
    return role_model_1.Role.findAll({ where: { isActive: true } });
};
exports.getAllActiveRole = getAllActiveRole;
//for get all user for dropdown
const getAllActiveMenu = () => {
    return menu_model_1.Menu.findAll({
        where: { isActive: true },
        raw: true,
        order: [["sequenceNumber", "ASC"]],
    });
};
exports.getAllActiveMenu = getAllActiveMenu;
//add Permission
const addPermission = (body) => {
    const { permission, id } = body;
    return role_model_1.Role.update({ permission }, { where: { id } });
};
exports.addPermission = addPermission;

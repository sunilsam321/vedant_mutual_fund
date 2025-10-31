"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getExternalAccountByExternalSource = exports.checkAccountData = exports.updateExternalAccount = exports.addExternalAccount = exports.getAllExternalAccountList = void 0;
const sequelize_1 = require("sequelize");
const init_control_db_1 = require("../../db/core/init-control-db");
const { MakeQuery } = require("../../services/model-service");
const getAllExternalAccountList = (query) => {
    const { limit, offset, modelOption, orderBy, attributes, forExcel } = MakeQuery({
        query: query,
        Model: init_control_db_1.ExternalAccountDetail,
    });
    if (forExcel) {
        return init_control_db_1.ExternalAccountDetail.findAll({
            where: modelOption,
            attributes,
            order: orderBy,
            raw: true,
        });
    }
    else {
        return init_control_db_1.ExternalAccountDetail.findAndCountAll({
            where: modelOption,
            attributes,
            order: orderBy,
            raw: true,
            limit,
            offset,
        });
    }
};
exports.getAllExternalAccountList = getAllExternalAccountList;
const addExternalAccount = (body) => {
    return init_control_db_1.ExternalAccountDetail.create(body);
};
exports.addExternalAccount = addExternalAccount;
const updateExternalAccount = (body, params) => {
    return init_control_db_1.ExternalAccountDetail.update(body, { where: { id: params.id } });
};
exports.updateExternalAccount = updateExternalAccount;
const checkAccountData = (body, params) => {
    const { external_source, account_type } = body;
    //for update time
    if (params && params.id) {
        return init_control_db_1.ExternalAccountDetail.findOne({
            where: { external_source, account_type, id: { [sequelize_1.Op.ne]: params.id } },
            raw: true,
        });
        // for add time
    }
    else {
        return init_control_db_1.ExternalAccountDetail.findOne({
            where: { external_source, account_type },
            raw: true,
        });
    }
};
exports.checkAccountData = checkAccountData;
const getExternalAccountByExternalSource = (body) => {
    return init_control_db_1.ExternalAccountDetail.findOne({
        where: { external_source: body.external_source, account_type: body.account_type }
    });
};
exports.getExternalAccountByExternalSource = getExternalAccountByExternalSource;

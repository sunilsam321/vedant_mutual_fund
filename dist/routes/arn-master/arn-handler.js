"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkARNData = exports.deleteARNData = exports.updateARNData = exports.addARNData = exports.getAllARNList = void 0;
const sequelize_1 = require("sequelize");
const init_control_db_1 = require("../../db/core/init-control-db");
const { MakeQuery } = require("../../services/model-service");
const getAllARNList = (query) => {
    const { limit, offset, modelOption, orderBy, attributes, forExcel } = MakeQuery({
        query: query,
        Model: init_control_db_1.ARNMaster,
    });
    if (forExcel) {
        return init_control_db_1.ARNMaster.findAll({
            where: modelOption,
            attributes,
            order: orderBy,
            raw: true,
        });
    }
    else {
        return init_control_db_1.ARNMaster.findAndCountAll({
            where: modelOption,
            attributes,
            order: orderBy,
            raw: true,
            limit,
            offset,
        });
    }
};
exports.getAllARNList = getAllARNList;
const addARNData = (body) => {
    return init_control_db_1.ARNMaster.create(body);
};
exports.addARNData = addARNData;
const updateARNData = (body, params) => {
    return init_control_db_1.ARNMaster.update(body, { where: { id: params.id } });
};
exports.updateARNData = updateARNData;
const deleteARNData = (params) => {
    return init_control_db_1.ARNMaster.destroy({ where: { id: params.id } });
};
exports.deleteARNData = deleteARNData;
const checkARNData = (body, params) => {
    const { ARNNo } = body;
    //for update time
    if (params && params.id) {
        return init_control_db_1.ARNMaster.findOne({
            where: { ARNNo, id: { [sequelize_1.Op.ne]: params.id } },
            raw: true,
        });
        // for add time
    }
    else {
        return init_control_db_1.ARNMaster.findOne({
            where: { ARNNo },
            raw: true,
        });
    }
};
exports.checkARNData = checkARNData;

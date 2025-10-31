"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
const { MakeFilter } = require("./filter-service");
const { MakeSort } = require("./sort-service");
const { MakeAttributes } = require("./attribute-service");
let RequestQuery = function () {
    this.info = {};
};
RequestQuery.prototype.add = function (info) {
    this.info = info;
};
let queryData = new RequestQuery();
//helper to make query
/**
 *
 * @param {obj} queryObject {page, limit, id, filter, sort, forExcel}
 * @returns {wholeQueryObject, modelOption, orderBy, orderBy, attributes, offset}
 */
const handleCheckBoxAction = (modelOption, query) => {
    if (query.excluded) {
        if (typeof query.excluded == 'string') {
            modelOption.push({ id: { [sequelize_1.Op.not]: query.excluded } });
        }
        else {
            modelOption.push({ id: { [sequelize_1.Op.notIn]: query.excluded } });
        }
    }
    if (query.included) {
        if (typeof query.included == 'string') {
            modelOption.push({ id: query.included });
        }
        else {
            modelOption.push({ id: { [sequelize_1.Op.in]: query.included } });
        }
    }
    // return modelOption
};
const MakeQuery = (obj) => {
    let { query, Model, filterSetting, orderSetting } = obj;
    const { page, limit, id, filters, sort, forExcel } = query;
    let convertedLimit = Number(limit);
    let offset = (page - 1) * convertedLimit;
    let filterObj = filters ? JSON.parse(filters) : null;
    let modelOption = MakeFilter(filterObj, filterSetting);
    let orderBy = MakeSort(sort, orderSetting);
    let attributes = MakeAttributes(Model);
    handleCheckBoxAction(modelOption, query);
    return {
        ...query,
        modelOption,
        orderBy,
        attributes,
        offset,
        limit: convertedLimit,
    };
};
const MakeOptions = (obj) => { };
module.exports = {
    MakeQuery,
    MakeOptions,
    queryData,
};

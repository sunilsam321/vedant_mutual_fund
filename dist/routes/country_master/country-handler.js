"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findCountrybyName = exports.getAllCountry = void 0;
const init_control_db_1 = require("../../db/core/init-control-db");
//for get all country for dropdown
const getAllCountry = () => {
    return init_control_db_1.CountryMaster.findAll();
};
exports.getAllCountry = getAllCountry;
const findCountrybyName = (name) => {
    return init_control_db_1.CountryMaster.findOne({
        where: {
            name
        }
    });
};
exports.findCountrybyName = findCountrybyName;

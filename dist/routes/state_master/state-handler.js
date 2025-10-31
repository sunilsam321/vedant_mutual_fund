"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllStateByCountry = void 0;
const init_control_db_1 = require("../../db/core/init-control-db");
//for get all state for dropdown
const getAllStateByCountry = (params) => {
    return init_control_db_1.StateMaster.findAll({
        where: { country_id: params.id },
        //   include: [
        //     {
        //       model: CountryMaster,
        //       attributes: ['id', "name"]
        //     }
        //   ],
    });
};
exports.getAllStateByCountry = getAllStateByCountry;

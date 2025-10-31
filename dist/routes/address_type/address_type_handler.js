"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getAllAddressType = void 0;
const init_control_db_1 = require("../../db/core/init-control-db");
const getAllAddressType = () => {
    return init_control_db_1.AddressType.findAll();
};
exports.getAllAddressType = getAllAddressType;

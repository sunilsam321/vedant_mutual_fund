"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findCartDataCount = exports.deleteInvestorMultiCartItem = exports.deleteInvestorCartItem = exports.getAllInvestorCartData = exports.addInvestorCartData = exports.findInvestorCartData = void 0;
const sequelize_1 = require("sequelize");
const init_control_db_1 = require("../../db/core/init-control-db");
const findInvestorCartData = (body) => {
    return init_control_db_1.InvestorCart.findOne({
        where: {
            investor_id: body.investor_id,
            scheme_id: body.scheme_id,
            user_id: body.user_id
        }
    });
};
exports.findInvestorCartData = findInvestorCartData;
const addInvestorCartData = (body) => {
    return init_control_db_1.InvestorCart.create(body);
};
exports.addInvestorCartData = addInvestorCartData;
const getAllInvestorCartData = (where) => {
    return init_control_db_1.InvestorCart.findAll({
        where,
        include: [{
                model: init_control_db_1.SchemeMaster,
                required: true,
                include: [
                    {
                        model: init_control_db_1.AMCMaster,
                    }, {
                        model: init_control_db_1.SchemePerformance,
                    },
                    // {
                    //   model: BseLumpsumParam,
                    //   required: true
                    // },
                    // {
                    //   model: bseSipParam,
                    //   separate: true,
                    //   where: {
                    //     frequency: "MONTHLY"
                    //   },
                    //   required: true
                    // }
                ]
            }]
    });
};
exports.getAllInvestorCartData = getAllInvestorCartData;
const deleteInvestorCartItem = (id) => {
    return init_control_db_1.InvestorCart.destroy({
        where: { id: id }
    });
};
exports.deleteInvestorCartItem = deleteInvestorCartItem;
const deleteInvestorMultiCartItem = (data) => {
    return init_control_db_1.InvestorCart.destroy({
        where: { id: { [sequelize_1.Op.in]: data.cartIds } }
    });
};
exports.deleteInvestorMultiCartItem = deleteInvestorMultiCartItem;
const findCartDataCount = (userId) => {
    return init_control_db_1.InvestorCart.count({
        where: {
            user_id: userId
        }
    });
};
exports.findCartDataCount = findCartDataCount;

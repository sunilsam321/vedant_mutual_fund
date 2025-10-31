"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMenu$ = void 0;
const menu_model_1 = require("./menu-model");
const getMenu$ = async (instance) => {
    try {
        return menu_model_1.Menu.findAll({
            where: { isActive: true },
        });
    }
    catch (error) {
        return error;
    }
};
exports.getMenu$ = getMenu$;

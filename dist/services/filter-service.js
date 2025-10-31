"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sequelize_1 = require("sequelize");
// const userData = require("./userService");
let SETTING_TYPES = [
    "customDate",
    "applyDefaults",
    "checkDelete",
    "checkActive",
];
const initFilters = (options) => {
    let init = [];
    //apply isactive filter
    if (options?.checkActive) {
        init.push({ active: 1 });
    }
    return init;
};
/**
 * @param {object} filterObj applied by user in front
 * @returns {array}
 */
exports.MakeFilter = (filterObj, settings) => {
    try {
        let options = initFilters(settings);
        if (filterObj) {
            for (let key of Object.keys(filterObj)) {
                let check = typeof filterObj[key];
                if (filterObj[key] != null && typeof filterObj[key] == "object") {
                    if (filterObj[key]?.type && filterObj[key]?.type == "dateRange") {
                        check = "dateRange";
                    }
                    if (filterObj[key]?.type && filterObj[key]?.type == "dateTime") {
                        check = "dateTime";
                    }
                    filterObj[key] = filterObj[key].value;
                }
                switch (check) {
                    case "string":
                        //handle keys with . in between
                        if (key.indexOf(".") > -1) {
                            options.push({
                                [`$${key}$`]: { [sequelize_1.Op.iLike]: `%${filterObj[key]}%` },
                            });
                        }
                        else {
                            options.push({
                                [key]: { [sequelize_1.Op.iLike]: `%${filterObj[key]}%` },
                            });
                        }
                        break;
                    case "boolean":
                        options.push({
                            [key]: filterObj[key],
                        });
                        break;
                    case "date":
                        if (settings && settings.customDate) {
                            options.push({
                                [sequelize_1.Op.and]: [
                                    (0, sequelize_1.literal)(`(CONVERT(DATE, ${settings.customDate}.${key})) = '${filterObj[key]}'`),
                                ],
                            });
                        }
                        else {
                            options.push({
                                [key]: new Date(filterObj[key]),
                            });
                        }
                    case "array":
                        break;
                    case "dateRange":
                        options.push({
                            [key]: { [sequelize_1.Op.between]: [filterObj[key][0], filterObj[key][1]] },
                        });
                        break;
                    case "dateTime":
                        let temp = filterObj[key].split("T").join(" ");
                        options.push({
                            [key]: { [sequelize_1.Op.substring]: `%${temp}%` },
                        });
                        break;
                    case "number":
                        if (key.indexOf(".") > -1) {
                            options.push({
                                [`$${key}$`]: { [sequelize_1.Op.iLike]: `%${filterObj[key]}%` },
                            });
                        }
                        else {
                            options.push({
                                [key]: filterObj[key],
                            });
                        }
                        break;
                    default:
                        break;
                }
            }
            return options;
        }
        return [];
    }
    catch (error) {
        return error;
    }
};

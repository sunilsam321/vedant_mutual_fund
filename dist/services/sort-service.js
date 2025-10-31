"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//get orderBy;
exports.MakeSort = (stringifiedSort, orderSetting) => {
    if (!stringifiedSort || stringifiedSort == "false") {
        return [["id", "DESC"]];
    }
    //parse sort object
    let sort = JSON.parse(stringifiedSort);
    let key = Object.keys(sort)[0];
    let ref = key.split(".");
    if (ref.length > 1) {
        return [[...ref, sort[key]]];
    }
    return [[key, sort[key]]];
};

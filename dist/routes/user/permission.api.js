"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.setPermission = exports.getPermission = exports.adjustMenu = void 0;
exports.permitedMenu = permitedMenu;
const express_1 = __importDefault(require("express"));
const proses_jwt_1 = __importDefault(require("proses-jwt"));
const proses_response_1 = require("proses-response");
const encryptResponse_service_1 = require("../../services/encryptResponse-service");
const role_handler_1 = require("../role/role-handler");
const router = express_1.default.Router();
// import { assignUserTypeId } from "../../db/handlers/assignUserType-handler";
const { tokenMiddleWare } = proses_jwt_1.default;
/**
 * to get all menu list with permission
 */
router.get("/getMenuPermissionList", tokenMiddleWare, async (req, res) => {
    try {
        // get the menu list
        const menu = await (0, role_handler_1.getAllActiveMenu)();
        if (!menu) {
            throw (0, proses_response_1.other)(res, "Did not get menu");
        }
        const getPermission = await (0, role_handler_1.getRolebyID)({ id: req.query.id });
        if (!getPermission) {
            throw (0, proses_response_1.other)(res, "Did not get permission");
        }
        const prepareMenu = await (0, exports.adjustMenu)(menu, null);
        const menuSetPermission = await (0, exports.setPermission)(prepareMenu, JSON.parse(getPermission?.permission));
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, menuSetPermission, "get Menu permission");
    }
    catch (error) {
        (0, proses_response_1.serverError)(res, error);
    }
});
router.post("/addMenuPermission", tokenMiddleWare, async (req, res) => {
    try {
        let updatedPermission = await (0, role_handler_1.addPermission)(req.body);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, updatedPermission, "Add permission Success");
        // sendEncryptedResponse(res, updatedPermission, "Add permission Success");
    }
    catch (error) {
        (0, proses_response_1.serverError)(res, error);
    }
});
const adjustMenu = (data, parent_id) => {
    if (!data)
        return;
    let tempMenu = [];
    data.forEach((ele) => {
        if (ele.parentID == parent_id) {
            let obj;
            if (parent_id == null) {
                obj = {
                    type: "parent",
                    id: ele.id,
                    title: ele.title,
                    icon: ele.icon,
                    link: ele.link,
                    children: (0, exports.adjustMenu)(data, ele.id),
                };
            }
            else {
                obj = {
                    id: ele.id,
                    title: ele.title,
                    link: ele.link,
                    parentID: parent_id,
                    type: "child",
                    children: [],
                };
            }
            tempMenu.push(obj);
        }
    });
    return tempMenu;
};
exports.adjustMenu = adjustMenu;
/** role based permited menu */
const getPermission = (singleMenu, permission) => {
    if (!singleMenu.children.length) {
        return [
            permission?.[singleMenu?.id]?.["view"],
            [],
            permission?.[singleMenu?.id],
        ];
    }
    const children = singleMenu.children
        .filter((i) => permission?.[i.id]?.["view"])
        .map((j) => ({ ...j, permission: permission?.[j.id] }));
    return [!!children.length, children, null];
};
exports.getPermission = getPermission;
/** return the permission based menu */
function permitedMenu(menu, permission) {
    const MENU = (0, exports.adjustMenu)(menu, null);
    // return MENU
    let tempMenu = [];
    for (let item of MENU) {
        const [flag, children, perm] = (0, exports.getPermission)(item, permission);
        if (flag) {
            if (perm) {
                tempMenu.push({
                    ...item,
                    children,
                    permission: perm,
                });
            }
            else {
                tempMenu.push({
                    ...item,
                    children,
                });
            }
        }
    }
    return tempMenu;
}
/**
 *  menu - if menu/submenu hav view permission then it is in sidebar
 */
var setPermission = function (menu, perm) {
    let d = setMenuOfViewPermission(menu, perm, false);
    return d;
    function setMenuOfViewPermission(menu, permission, isChild = false) {
        return menu.filter((item) => {
            const basePerm = {
                view: false,
                add: false,
                edit: false,
                delete: false,
                disabled: false,
            };
            const singlePerm = permission ? permission[item?.id] : basePerm;
            if (item?.children?.length == 0) {
                item.permission = singlePerm;
                return true;
            }
            else if (item?.children?.length > 0) {
                /**if menu have children then recursive call for pemission set in child menu */
                item.children = setMenuOfViewPermission(item.children, perm, true);
                return item.children.length > 0;
            }
            else {
                return false;
            }
        });
    }
};
exports.setPermission = setPermission;
module.exports = router;

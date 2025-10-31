"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const proses_jwt_1 = __importDefault(require("proses-jwt"));
const proses_response_1 = require("proses-response");
const error_logger_1 = __importDefault(require("../../db/core/logger/error-logger"));
const validation_middleware_1 = require("../../middlewares/validation.middleware");
const encryptResponse_service_1 = require("../../services/encryptResponse-service");
const zod_params_1 = require("../../validations/zod-params");
const role_handler_1 = require("./role-handler");
const role_validation_1 = require("./role-validation");
let { tokenMiddleWare } = proses_jwt_1.default;
const router = express_1.default.Router();
//findAllRoles dropdown
router.get("/getRoles", tokenMiddleWare, async (req, res) => {
    try {
        let allRoles = await (0, role_handler_1.getAllRoles)();
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, allRoles, "get Roles");
    }
    catch (error) {
        error_logger_1.default.write({ type: "getRoles error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//findAllRoles
router.get("/getAllRoles", tokenMiddleWare, async (req, res) => {
    try {
        let allRoles = await (0, role_handler_1.getAllRole)(req.query);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, allRoles, "login successfull");
    }
    catch (error) {
        error_logger_1.default.write({ type: "getAllRoles error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//Get all role for dropdown
router.get("/getAllActiveRole", tokenMiddleWare, async (req, res) => {
    try {
        let country = await (0, role_handler_1.getAllActiveRole)();
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, country, "Get Data successfully");
    }
    catch (error) {
        error_logger_1.default.write({ type: "getAllActiveRole error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//get by id
router.get("/getRolebyID/:id", (0, validation_middleware_1.validate)({ params: zod_params_1.v_params }), tokenMiddleWare, async (req, res) => {
    try {
        let role = await (0, role_handler_1.getRolebyID)(req.params);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, role, "Get Data Successfully by ID");
    }
    catch (error) {
        error_logger_1.default.write({ type: "getRolebyID error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//addrole
router.post("/addRole", (0, validation_middleware_1.validate)({ body: role_validation_1.v_role }), tokenMiddleWare, async (req, res) => {
    try {
        //validates the request body
        const body = role_validation_1.v_role.parse(req.body);
        const nameData = await (0, role_handler_1.checkRoleName)(body);
        if (nameData) {
            throw (0, proses_response_1.alreadyExist)(res, "Role already exist");
        }
        ;
        body.permission = '{\"1\":{\"view\":true,\"add\":false,\"edit\":false,\"delete\":true,\"disabled\":true},\"viewAll\":true,\"addAll\":true,\"editAll\":true,\"deleteAll\":true,\"disabled\":true}';
        let role = await (0, role_handler_1.addRole)(body);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, role, "New Role is Added");
    }
    catch (error) {
        error_logger_1.default.write({ type: "addRole error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//updateRole
router.put("/updateRole/:id", (0, validation_middleware_1.validate)({ body: role_validation_1.v_role, params: zod_params_1.v_params }), tokenMiddleWare, async (req, res) => {
    try {
        const body = role_validation_1.v_role.parse(req.body);
        const nameData = await (0, role_handler_1.checkRoleName)(body, req.params);
        if (nameData) {
            throw (0, proses_response_1.alreadyExist)(res, "This Role already exists");
        }
        let role = await (0, role_handler_1.updateRole)(body, req.params);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, role, "Data updated successfully");
    }
    catch (error) {
        error_logger_1.default.write({ type: "updateRole error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
//deleteRole
router.delete("/deleteRole/:id", tokenMiddleWare, async (req, res) => {
    try {
        let role = await (0, role_handler_1.deleteRole)(req.params);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, role, "Data Deleted successfully");
    }
    catch (error) {
        console.log(error, "errorrrrrrrrr");
        error_logger_1.default.write({ type: "deleteRole error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
module.exports = router;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendEncryptedResponse = void 0;
const proses_response_1 = require("proses-response");
const encryptDecrypt_service_1 = require("./encryptDecrypt-service");
const sendEncryptedResponse = async (res, data, msg) => {
    // req.logger.info(
    //   `[${req.route.path}, ${stringifyMethod(req.route.methods)}][${currentTime}], ${msg}`
    // );
    let encryptedData = await (0, encryptDecrypt_service_1.encryptData)(data);
    return (0, proses_response_1.success)(res, encryptedData, msg);
    //return success(res, data, msg)
};
exports.sendEncryptedResponse = sendEncryptedResponse;

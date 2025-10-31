"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SmsService = void 0;
const constant_1 = require("../utils/constant");
const credentialService_1 = require("./credentialService");
const axios = require("axios");
class SmsService {
    static async sendSmsUsingNimbus(to, message) {
        console.log("to = " + to);
        console.log("message = " + message);
        let creObj = {
            type: constant_1.ExternalEntity.SMS,
        };
        let credentialsData = await (0, credentialService_1.getExternalCred)(creObj);
        const username = credentialsData.username;
        const password = credentialsData.password;
        const sender = credentialsData.sender_id;
        const entityID = credentialsData.entity_id;
        const templateID = credentialsData.template_id;
        // Construct the URL for the API request
        //const apiUrl = `http://nimbusit.co.in/api/swsendSingle.asp?username=${username}&password=${password}&sender=${sender}&sendto=${to}&entityID=${entityID}&templateID=${templateID}&message=${encodeURIComponent(message)}`;
        const apiUrl = `${credentialsData.api_base_url}username=${username}&password=${password}&sender=${sender}&sendto=${to}&entityID=${entityID}&templateID=${templateID}&message=${encodeURIComponent(message)}`;
        console.log(apiUrl);
        // const username = process.env.NIMBUS_UID;
        // const password = process.env.NUMBUS_PWD;
        // const sender = process.env.NIMBUS_SENDERID;
        // const entityID = process.env.NIMBUS_ENTITYID;
        // const templateID = process.env.NIMBUS_TEMPLATEID;
        // Construct the URL for the API request
        //const apiUrl = `http://nimbusit.co.in/api/swsendSingle.asp?username=${username}&password=${password}&sender=${sender}&sendto=${to}&entityID=${entityID}&templateID=${templateID}&message=${encodeURIComponent(message)}`;
        // const apiUrl=`${process.env.NIMBUS_URL}username=${username}&password=${password}&sender=${sender}&sendto=${to}&entityID=${entityID}&templateID=${templateID}&message=${encodeURIComponent(message)}`
        // console.log(apiUrl)
        //http://nimbusit.co.in/api/swsendSingle.asp?username=t1vedant&password=LalitVDNPA007&sender=VDNPAY&sendto=919xxxx&entityID=170134xxxxxxxxx&templateID=1207168612639973529&message=hello
        try {
            const response = await axios.get(apiUrl);
            console.log(response.data, "response.data");
            return response.data; // The response from the SMS API
        }
        catch (error) {
            console.error("Error sending SMS:", error);
            throw new Error("Failed to send SMS");
        }
    }
}
exports.SmsService = SmsService;

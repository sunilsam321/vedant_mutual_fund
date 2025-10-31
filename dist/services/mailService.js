"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendEmail = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const fs_1 = __importDefault(require("fs"));
const handlebars_1 = __importDefault(require("handlebars"));
const environment_1 = __importDefault(require("../environment"));
// import { makePromise } from "../utils/helpers";
const logging_service_1 = require("./logging-service");
const credentialService_1 = require("./credentialService");
const constant_1 = require("../utils/constant");
const config = require("../config/config")[environment_1.default];
const emailConfig = config.email; // mail configuration in config file
handlebars_1.default.registerHelper("isTrue", function (value) {
    return value === true || value === "true";
});
//send mail using nodemailer for both simple text or html file
//history[hasmukh]
const sendEmail = async (mailData) => {
    try {
        let res;
        if (!mailData) {
            console.log("NO MAIL DATA FOUND");
            return false;
        }
        let mailOptions = {
            from: mailData.from || '"Vedant Asset Limited" <no-reply@vedantasset.com>',
            // to: mailData.to || emailConfig.SENDER_EMAIL_ID,
            to: `${mailData.toName ? mailData.toName : ""} <${mailData.to}>` ||
                emailConfig.SENDER_EMAIL_ID,
            subject: mailData.subject || "Vedant Email",
            attachments: mailData.attachments ? mailData.attachments : null,
        };
        if (mailData.replyTo) {
            mailOptions = { ...mailOptions, replyTo: mailData.replyTo };
        }
        let creObj = {
            type: constant_1.ExternalEntity.Email, // Or whatever type is needed
        };
        let credentialsData = await (0, credentialService_1.getExternalCred)(creObj);
        if (!credentialsData) {
            throw new Error("Email credentials not found");
        }
        // 2️⃣ Create transporter using fetched credentials
        const nodemailerTransporter = nodemailer_1.default.createTransport({
            host: credentialsData.api_base_url,
            port: credentialsData.membercode,
            // secure: credentialsData.membercode === 465, // true for 465, false for others
            auth: {
                user: credentialsData.username,
                pass: credentialsData.password,
            },
        });
        // email with FILE
        if (mailData.htmlFile) {
            await fs_1.default.readFile(`${config.templatePath}/${mailData.htmlFile}.html`, { encoding: "utf8" }, async function (err, hbHtml) {
                if (err) {
                    console.log(err);
                    throw err;
                }
                else {
                    mailOptions.html = await handlebars_1.default.compile(hbHtml)(mailData.replacements);
                    res = await nodemailerTransporter.sendMail(mailOptions);
                    let { htmlFile, attachments, html, replacements, ...rest } = mailData;
                    (0, logging_service_1.logSmsEmail)(JSON.stringify({ ...rest, res }), "success");
                    return res;
                }
            });
        }
        else {
            // email without FILE
            mailOptions.text = mailData.text ? mailData.text : "No Text";
            if (mailData?.html) {
                mailOptions.html = mailData.html;
            }
            if (environment_1.default == "production") {
                if (mailData?.cc) {
                    mailOptions.cc = mailData.cc;
                }
            }
            res = await nodemailerTransporter.sendMail(mailOptions);
            let { htmlFile, html, attachments, replacements, ...rest } = mailData;
            (0, logging_service_1.logSmsEmail)(JSON.stringify({ ...rest, res }), "success");
            return res;
        }
    }
    catch (error) {
        (0, logging_service_1.logSmsEmail)(error, "err");
    }
};
exports.sendEmail = sendEmail;

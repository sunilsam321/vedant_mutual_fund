"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Cronjob = void 0;
const node_cron_1 = __importDefault(require("node-cron"));
const mornig_star_service_1 = require("./mornig-star-service");
const constant_1 = require("../utils/constant");
const credentialService_1 = require("./credentialService");
const MSAPI_BASE_URL = '/service/mf/';
const MSAPI_BASE_URL_PREDefinedAPI = 'https://api.morningstar.com/service/mf/';
const cronTimings = {
    evevry5sec: "17 17 * * *",
    everyDayAt5pm: "0 17 * * *",
    everyDayAt10pm: "0 22 * * *",
    everyDayAt9pm: "0 21 * * *",
    everyDayAt9AndHalfpm: "30 21 * * *",
    everyDayAt11pm: "0 23 * * *",
    everyDayAt1230AM: "30 0 * * *",
    everyDatAt7AM: "0 7 * * *", //Note: this timings are set considering current server
    everyDatAt1AM: "0 1 * * *", //Note: this timings are set considering current server
    everyMonthOn14thAt7PM: "0 19 14 * *", //Note: this timings are set considering current server
};
class Cronjob {
    static startAll() {
        this.dailyUpdateData();
        this.monthlyUpdateData();
    }
    static async dailyUpdateData() {
        node_cron_1.default.schedule(cronTimings.everyDatAt1AM, async () => {
            let creObj = {
                type: constant_1.ExternalEntity.MORNINGSTAR,
            };
            let credentialsData = await (0, credentialService_1.getExternalCred)(creObj);
            const msAccessCode = await (0, mornig_star_service_1.getMSAccessCode)(credentialsData);
            console.log("Cron Job - MS Access Code fetched ...", msAccessCode);
            await (0, mornig_star_service_1.manageNFOSchemeMasterFroMS)(`${credentialsData.api_base_url}${MSAPI_BASE_URL}tkrb9ibplheheg6i/universeid/a474jn2umh8ld7w6?accesscode=${msAccessCode}&format=json`, false);
            console.log("Cron Job - Scheme Master updated ...");
            await (0, mornig_star_service_1.manageSchemePerformanceData)(`${credentialsData.api_base_url}${MSAPI_BASE_URL}mv40tu9ban46nnr0/isin/<schemeISIN>?accesscode=${msAccessCode}&format=json`);
            console.log("Cron Job - Performance data updated ...");
            await (0, mornig_star_service_1.manageSchemesHistoricalNavData)(`${credentialsData.api_base_url}${MSAPI_BASE_URL}Price/isin/<schemeISIN>?accesscode=${msAccessCode}&format=json`, `${MSAPI_BASE_URL_PREDefinedAPI}Price/isin/<schemeISIN>?accesscode=${msAccessCode}&startdate=<startdate>&enddate=<enddate>&format=json`);
            console.log("Cron Job - Historical Nav data updated ...");
        });
        //    for scheme master update
        // await manageAMCDetailsForSchemes(`${credentialsData.api_base_url}${MSAPI_BASE_URL}gnie2ggqx3zeyn2q/isin/<schemeISIN>?accesscode=${msAccessCode}&format=json`) for amc master update
    }
    static monthlyUpdateData() {
        node_cron_1.default.schedule(cronTimings.everyMonthOn14thAt7PM, async () => {
            let creObj = {
                type: constant_1.ExternalEntity.MORNINGSTAR,
            };
            let credentialsData = await (0, credentialService_1.getExternalCred)(creObj);
            const msAccessCode = await (0, mornig_star_service_1.getMSAccessCode)(credentialsData);
            await (0, mornig_star_service_1.manageSchemeRiskRatioData)(`${credentialsData.api_base_url}${MSAPI_BASE_URL}hji6d9g8bj0juzj7/isin/<schemeISIN>?accesscode=${msAccessCode}&format=json`);
            console.log("Cron Job - Risk Ratio updated ...");
            await (0, mornig_star_service_1.manageHoldingDetailsForSchemes)(`${credentialsData.api_base_url}${MSAPI_BASE_URL}iu0emrnlxh113lv5/isin/<schemeISIN>?accesscode=${msAccessCode}&format=json`);
            console.log("Cron Job - Holdings Data updated...");
            await (0, mornig_star_service_1.manageMarketCapAllocData)(`${credentialsData.api_base_url}${MSAPI_BASE_URL}af1a0w0cbi1ja6bc/isin/<schemeISIN>?accesscode=${msAccessCode}&format=json`);
            console.log("Cron Job - Market Cap Alloc Data Updated...");
            await (0, mornig_star_service_1.manageSchemeMasterAdditionalParameters)(`${credentialsData.api_base_url}${MSAPI_BASE_URL}tzg3nrz5hmd9i9vu/isin/<schemeISIN>?accesscode=${msAccessCode}&format=json`);
            console.log("Cron Job - Additional Parameters Updated...");
        });
    }
}
exports.Cronjob = Cronjob;

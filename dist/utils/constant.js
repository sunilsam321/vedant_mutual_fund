"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExternalEntity = exports.ACCOUNT_TYPE = exports.DEFAULT_SIGNZY_PLATFORM = exports.SIGNZY_PLATFORM = exports.SIGNZY_BASE_URL = exports.MEMBER_TYPE = exports.SCHEME_OPTION = exports.SCHEME_DIVIDEND_OPTION = exports.DIGILOCKER_TYPE = exports.SIGNZY_CREDS = exports.USER_TYPE = exports.ROLE = exports.questionType = exports.MONTHS_IN_A_YEAR = exports.GLOBAL_CONSTANTS = exports.AI_TYPE = void 0;
const config_1 = __importDefault(require("../config/config"));
const environment_1 = __importDefault(require("../environment"));
const config = config_1.default[environment_1.default];
exports.AI_TYPE = {
    Traditional_AI: 1,
    Generative_AI: 2,
    Predictive_AI: 3,
};
exports.GLOBAL_CONSTANTS = {
    // Assets_Header: [ 'Unique Code', 'Asset Name', 'Assets Code', 'Sub-Assets Code', 'Serial No', 'Comp Code', 'Location Code', 'Location Name', 'Location Site', 'Cap Date', 'Asset Cost', 'Responsible Person', 'Tag Type', 'Tag Status', 'Tag Date', 'Is Written'],
    Assets_Header: [
        "Unique Code",
        "Assets Code",
        "Serial No",
        "Sub-Assets Code",
        "Comp Code",
        "Cap Date",
        "Location Code",
        "Location Name",
        "Asset Name",
        // 'Location Site',
        //// 'BA',
        //// 'Asset Class',
        //// 'Asset Class Description',
        //// 'Cost Center',
        //// 'ICC',
        //// 'ICC Description',
        // 'Business Group',
        // 'Asset Current APC',
        // 'Asset Current BK Value (Local)',
        // 'Asset Current BK Value (London)',
        // 'Responsible Person',
        // 'Tag Type',
        // 'Tag Status',
        // 'Tag Date',
        // 'Is Written Off'
    ],
    CompCodeList: ["HUL", "UIPL"],
    TagTypeList: ["Metal", "Label"],
};
exports.MONTHS_IN_A_YEAR = 12;
exports.questionType = {
    optional: 1,
    input: 2,
    range: 3,
};
exports.ROLE = {
    superAdmin: 1,
    investor: 2,
    RM: 3,
    partner: 4,
    backOffice: 5,
};
exports.USER_TYPE = {
    superAdmin: 1,
    InvestorRegistration: 2,
    RM: 3,
    partner: 4,
    backOffice: 5,
};
exports.SIGNZY_CREDS = {
    username: "vedantasset_preprod_absl",
    password: "yB17Fc2YJblQ",
};
exports.DIGILOCKER_TYPE = {
    panDigiLocker: "panDigiLocker",
    aadhaarDigiLocker: "aadhaarDigiLocker",
    dlDigiLocker: "dlDigiLocker",
};
exports.SCHEME_DIVIDEND_OPTION = {
    Payout: 'DP',
    ReInvest: 'DR',
    Growth: 'GR',
};
exports.SCHEME_OPTION = {
    Growth: 1,
    Dividend: 2,
};
exports.MEMBER_TYPE = {
    OWNER: 1,
    MEMBER: 2,
};
exports.SIGNZY_BASE_URL = "https://multi-channel-preproduction.signzy.tech/api";
exports.SIGNZY_PLATFORM = 1;
exports.DEFAULT_SIGNZY_PLATFORM = 1;
//added by rakesh sinha
exports.ACCOUNT_TYPE = [
    { code: 1, value: "SI" },
    { code: 2, value: "JO" },
    { code: 3, value: "AS" }
];
exports.ExternalEntity = {
    CVLKRA: "CVLKRA",
    MORNINGSTAR: "MORNINGSTAR",
    MFU: "MFU",
    Cashfree: "Cashfree",
    Signzy: "Signzy",
    SMS: "SMS",
    Email: "Email",
};

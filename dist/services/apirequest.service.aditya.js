"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.apiRequest2 = void 0;
const axios_1 = __importDefault(require("axios"));
const https_1 = __importDefault(require("https"));
const createAxiosInstance = (apiUrl, customConfig = {}) => {
    const agent = new https_1.default.Agent({ rejectUnauthorized: false });
    return axios_1.default.create({
        baseURL: apiUrl,
        httpsAgent: agent,
        ...customConfig,
    });
};
const apiRequest2 = async ({ method = 'post', url, headers = {}, data = null, params = {}, retries = 3, timeout = 10000, }) => {
    const axiosInstance = createAxiosInstance(url);
    const config = {
        method,
        url,
        headers,
        data,
        params,
        timeout,
        maxBodyLength: Infinity,
        httpsAgent: axiosInstance.defaults.httpsAgent,
    };
    try {
        console.log("[apiRequest] Sending request to:", url);
        const response = await axiosInstance.request(config);
        console.log("[apiRequest] Full response:", response);
        return response.data;
    }
    catch (error) {
        console.error("[apiRequest] Error during API request:", error);
        throw error;
    }
};
exports.apiRequest2 = apiRequest2;

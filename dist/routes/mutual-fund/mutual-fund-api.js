"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const proses_jwt_1 = __importDefault(require("proses-jwt"));
const proses_response_1 = require("proses-response");
const error_logger_1 = __importDefault(require("../../db/core/logger/error-logger"));
const encryptResponse_service_1 = require("../../services/encryptResponse-service");
let { tokenMiddleWare } = proses_jwt_1.default;
const mutual_fund_handler_1 = require("./mutual-fund-handler");
const scheme_handler_1 = require("../scheme/scheme-handler");
const router = express_1.default.Router();
router.get("/get-top-performing-funds", async (req, res) => {
    try {
        let allScheme = await (0, mutual_fund_handler_1.getTopPerformingSchemeList)();
        allScheme = JSON.parse(JSON.stringify(allScheme));
        allScheme = await Promise.all(allScheme.map(async (item) => {
            let findCatAvg = await (0, mutual_fund_handler_1.findCategoryAvg)(item?.SchemeMaster?.SchemeCategory?.ID);
            return {
                ...item,
                categoryReturnAvg: findCatAvg[0]?.Return1yrAVG,
            };
        }));
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, allScheme, "get top scheme list");
    }
    catch (error) {
        error_logger_1.default.write({ type: "top-performing-schemes error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get("/get-top-performing-schemes", tokenMiddleWare, async (req, res) => {
    try {
        let getCategory = await (0, scheme_handler_1.getAllSchemeCategory)();
        getCategory = JSON.parse(JSON.stringify(getCategory));
        let getAllSchemeData = await Promise.all(getCategory.map(async (item) => {
            let allScheme = await (0, mutual_fund_handler_1.getTopSchemeListByCatId)(item.ID);
            allScheme = JSON.parse(JSON.stringify(allScheme));
            allScheme = await Promise.all(allScheme.map(async (item) => {
                let findCatAvg = await (0, mutual_fund_handler_1.findCategoryAvg)(item?.SchemeMaster?.SchemeCategory?.ID);
                let findMinAmount = await (0, mutual_fund_handler_1.findByISINNo)(item?.SchemeMaster?.schemeISIN);
                return {
                    ...item,
                    categoryReturnAvg: findCatAvg[0]?.Return1yrAVG,
                    minAmount: findMinAmount?.length
                        ? findMinAmount[0]?.min_amt
                        : null,
                };
            }));
            return {
                id: item.ID,
                categoryName: item.Name,
                scheme: allScheme,
            };
        }));
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, getAllSchemeData, "get top scheme list");
    }
    catch (error) {
        console.log(error, "errorrrrrrr");
        error_logger_1.default.write({ type: "top-performing-schemes error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get("/get-top-mutual-fund-catdata", tokenMiddleWare, async (req, res) => {
    try {
        let getCategory = await (0, scheme_handler_1.getAllSchemeCategory)();
        getCategory = JSON.parse(JSON.stringify(getCategory));
        let getAllSchemeData = await Promise.all(getCategory.map(async (item) => {
            let allSubCategory = await (0, scheme_handler_1.getAllSchemeSubCategorybyId)({
                id: item.ID,
            });
            allSubCategory = JSON.parse(JSON.stringify(allSubCategory));
            allSubCategory = await Promise.all(allSubCategory.map(async (subItem) => {
                let findSubCatAvg = await (0, mutual_fund_handler_1.findSubCategoryAvg)(subItem?.Id);
                let getScheme = await (0, mutual_fund_handler_1.getTopSchemeListBySubCatId)(subItem?.Id);
                getScheme = JSON.parse(JSON.stringify(getScheme));
                return {
                    subCategoryId: subItem.Id,
                    subCategoryName: subItem.Name,
                    subCategoryReturnAvg: findSubCatAvg[0]?.Returns3yrAVG,
                    scheme: getScheme,
                };
            }));
            const top3SubCategories = allSubCategory
                .filter((d) => d.subCategoryReturnAvg != null)
                .sort((a, b) => b.subCategoryReturnAvg - a.subCategoryReturnAvg)
                .slice(0, 3);
            return {
                id: item.ID,
                categoryName: item.Name,
                subCategory: top3SubCategories,
            };
        }));
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, getAllSchemeData, "get top scheme list");
    }
    catch (error) {
        error_logger_1.default.write({ type: "get-top-mutual-fund-catdata error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get("/get-mutual-fund-classes-scheme", tokenMiddleWare, async (req, res) => {
    try {
        let getCategory = await (0, scheme_handler_1.getAllSchemeCategory)();
        getCategory = JSON.parse(JSON.stringify(getCategory));
        let allScheme = await Promise.all(getCategory.map(async (item) => {
            let allSubCategory = await (0, scheme_handler_1.getAllSchemeSubCategorybyId)({
                id: item.ID,
            });
            allSubCategory = JSON.parse(JSON.stringify(allSubCategory));
            let findAllScheme = await (0, mutual_fund_handler_1.getAllSchemeList)(item?.ID, req.query);
            findAllScheme = JSON.parse(JSON.stringify(findAllScheme));
            return {
                id: item.ID,
                categoryName: item.Name,
                subCategoryList: allSubCategory,
                schemeList: findAllScheme,
            };
        }));
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, allScheme, "get top scheme list");
    }
    catch (error) {
        error_logger_1.default.write({
            type: "get-mutual-fund-classes-scheme error",
            error,
        });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get("/get-new-fund-offer-list", tokenMiddleWare, async (req, res) => {
    try {
        let getnewFund = await (0, mutual_fund_handler_1.getNewFundOfferList)(req.query);
        getnewFund = JSON.parse(JSON.stringify(getnewFund));
        let newFundList = await Promise.all(getnewFund.map(async (item) => {
            const nfoDate = new Date(item.nfo_start_date);
            const nfoEndDate = item.nfo_end_date
                ? new Date(item.nfo_end_date)
                : null;
            const today = new Date();
            // const diffDays = (nfoDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);
            const diffDays = (nfoEndDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);
            if (nfoEndDate && diffDays) {
                if (diffDays >= 0 && diffDays <= 4) {
                    item.fundStatus = "Closing Soon";
                }
                else {
                    item.fundStatus = "Open";
                }
            }
            return item;
        }));
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, newFundList, "get top scheme list");
    }
    catch (error) {
        error_logger_1.default.write({ type: "get-new-fund-offer-list error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get("/get-top-amc-list", tokenMiddleWare, async (req, res) => {
    try {
        let amcList = await (0, mutual_fund_handler_1.getAllAMCList)();
        amcList = JSON.parse(JSON.stringify(amcList));
        let topAMCList = await Promise.all(amcList.map(async (item) => {
            let getAMCData = await (0, mutual_fund_handler_1.getSchemeByAMCId)(item.id);
            return {
                ...item,
                total_schemes: getAMCData[0]?.total_schemes,
                total_AUM: getAMCData[0]?.total_AUM,
                AUMDate: getAMCData[0]?.AUMDate,
            };
        }));
        const searchTerm = req.query.search?.toString()?.toLowerCase();
        let top12AMC;
        if (searchTerm) {
            top12AMC = topAMCList
                .filter((d) => d.total_AUM != null)
                .filter((d) => d.Name.toLowerCase().includes(searchTerm))
                .sort((a, b) => b.total_AUM - a.total_AUM)
                .slice(0, 12);
        }
        else {
            top12AMC = topAMCList
                .filter((d) => d.total_AUM != null)
                .sort((a, b) => b.total_AUM - a.total_AUM)
                .slice(0, 12);
        }
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, top12AMC, "get top AMC list");
    }
    catch (error) {
        error_logger_1.default.write({ type: "get-top-amc-list error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get("/get-top-fund-managers-list", tokenMiddleWare, async (req, res) => {
    try {
        let findAllManager = await (0, mutual_fund_handler_1.getAllFundManagerList)();
        findAllManager = JSON.parse(JSON.stringify(findAllManager));
        let topFundManagerList = await Promise.all(findAllManager.map(async (item) => {
            let scheme_manager = item.SchemeFundManagers;
            let schemeIds = [];
            scheme_manager?.map((d) => {
                schemeIds.push(d?.SchemeMaster?.id);
            });
            let topScheme = null;
            let getAMCData = await (0, mutual_fund_handler_1.getSchemeByIds)(schemeIds);
            if (scheme_manager?.length) {
                topScheme = scheme_manager?.reduce((max, current) => {
                    const currentReturn = current.SchemeMaster?.SchemePerformances?.[0]?.Returns3yr || 0;
                    const maxReturn = max.SchemeMaster?.SchemePerformances?.[0]?.Returns3yr || 0;
                    return currentReturn > maxReturn ? current : max;
                }, scheme_manager[0]);
            }
            delete item.SchemeFundManagers;
            return {
                ...item,
                total_schemes: getAMCData[0]?.total_schemes,
                total_AUM: getAMCData[0]?.total_AUM,
                Avg_5yrs_Return: getAMCData[0]?.Returns5yr_AVG,
                topScheme: topScheme,
            };
        }));
        let top12AMC = topFundManagerList
            .filter((d) => d.total_AUM != null)
            .sort((a, b) => b.total_AUM - a.total_AUM)
            .slice(0, 12);
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, top12AMC, "get top fund managers list");
    }
    catch (error) {
        error_logger_1.default.write({ type: "get-top-fund-managers-list error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get("/get-fund-manager-detail/:id", tokenMiddleWare, async (req, res) => {
    try {
        let findManagerData = await (0, mutual_fund_handler_1.getFundManagerDataById)(req.params.id);
        findManagerData = JSON.parse(JSON.stringify(findManagerData));
        let schemeIds = [];
        findManagerData?.SchemeFundManagers.map(async (item) => {
            schemeIds.push(item?.SchemeMaster?.id);
        });
        let getAMCData = await (0, mutual_fund_handler_1.getSchemeByIds)(schemeIds);
        if (findManagerData?.SchemeFundManagers?.length) {
            findManagerData.SchemeFundManagers =
                findManagerData.SchemeFundManagers.slice(0, 12);
        }
        let finalObj = {
            ...findManagerData,
            total_schemes: getAMCData[0]?.total_schemes,
            total_AUM: getAMCData[0]?.total_AUM,
            Avg_5yrs_Return: getAMCData[0]?.Returns5yr_AVG,
            managerStartDate: findManagerData?.SchemeFundManagers[0]?.manager_startdate,
        };
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, finalObj, "get fund manager detail");
    }
    catch (error) {
        error_logger_1.default.write({ type: "get-fund-manager-detail error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
router.get("/get-scheme-by-amc-id/:id", tokenMiddleWare, async (req, res) => {
    try {
        let getCategory = await (0, scheme_handler_1.getAllSchemeCategory)();
        getCategory = JSON.parse(JSON.stringify(getCategory));
        let ovObj;
        let allScheme = await Promise.all(getCategory.map(async (item) => {
            let allSubCategory = await (0, scheme_handler_1.getAllSchemeSubCategorybyId)({
                id: item.ID,
            });
            allSubCategory = JSON.parse(JSON.stringify(allSubCategory));
            let getSchemeData = await (0, mutual_fund_handler_1.getSchemeDataByAMCId)(item?.ID, req.params.id, req.query);
            getSchemeData = JSON.parse(JSON.stringify(getSchemeData));
            let schemeOverview = await (0, mutual_fund_handler_1.getSchemeByAMCId)(req.params.id);
            ovObj = {
                total_schemes: schemeOverview[0]?.total_schemes,
                total_AUM: schemeOverview[0]?.total_AUM,
                AUMDate: schemeOverview[0]?.AUMDate,
                amc_name: getSchemeData?.rows[0]?.AMCMaster?.Name,
                amc_id: getSchemeData?.rows[0]?.AMCMaster?.id,
            };
            return {
                id: item.ID,
                categoryName: item.Name,
                subCategoryList: allSubCategory,
                schemeList: getSchemeData,
                //   overview: ovObj,
            };
        }));
        let finalObj = {
            categoryData: allScheme,
            overview: ovObj,
        };
        (0, encryptResponse_service_1.sendEncryptedResponse)(res, finalObj, "get scheme data");
    }
    catch (error) {
        error_logger_1.default.write({ type: "get-scheme-by-amc-id error", error });
        (0, proses_response_1.serverError)(res, error);
    }
});
module.exports = router;

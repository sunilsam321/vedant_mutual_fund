"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateNFOSchemeMaster = exports.findNFOSchemeMaster = exports.createNFOSchemeMaster = exports.getBanchMarkMapping = exports.updateAMC = exports.createAMC = exports.getAMCByamc_reg_name = exports.createBanchMarkMapping = exports.createBanchMark = exports.getBanchMarkByName = exports.createSubCategory = exports.getSubCategoryBYMSName = exports.updateSchemeRiskRatio = exports.createSchemeRiskRatio = exports.getSchemeRiskRatio = exports.findSchemeHistoricalNav = exports.bulkCreateSchemeHistoricalNav = exports.createSchemeHistoricalNav = exports.updateSchemePerformance = exports.createSchemePerformance = exports.getSchemePerformance = exports.updateScheme_marketcapalloc = exports.createScheme_marketcapalloc = exports.createBulkScheme_historical_allocation = exports.destroyScheme_historical_allocation = exports.getScheme_marketcapalloc = exports.createSchemeFundManager = exports.createFundManager = exports.getFundManagersbyMangerId = exports.getSchemeFundManagers = exports.updateExternalAccountDetailsById = exports.updateSchemeMasterById = exports.updateSchemeMaster = exports.createSchemeMaster = exports.getSchemeMasterCountfilter = exports.getSchemeMasterCount = exports.getSchemeMaster = exports.addSchemeHoldings = void 0;
const amc_master_model_1 = require("../amc_master/amc_master-model");
const fund_managers_master_model_1 = require("../fund_managers_master/fund_managers_master.model");
const external_account_detail_model_1 = require("../kyc-flow/external_account_detail-model");
const nfo_scheme_master_model_1 = require("./nfo-scheme-master-model");
const scheme_benchmark_mapping_model_1 = require("./scheme_benchmark_mapping.model");
const scheme_benchmark_master_model_1 = require("./scheme_benchmark_master.model");
const scheme_fund_managers_model_1 = require("./scheme_fund_managers.model");
const scheme_historical_allocation_model_1 = require("./scheme_historical_allocation.model");
const scheme_historical_nav_model_1 = require("./scheme_historical_nav.model");
const scheme_holdings_model_1 = require("./scheme_holdings.model");
const scheme_marketcapalloc_model_1 = require("./scheme_marketcapalloc.model");
const scheme_master_model_1 = require("./scheme_master.model");
const scheme_performance_model_1 = require("./scheme_performance.model");
const scheme_riskratio_model_1 = require("./scheme_riskratio.model");
const scheme_subcategory_model_1 = require("./scheme_subcategory.model");
const addSchemeHoldings = (ObjArray) => {
    return scheme_holdings_model_1.SchemeHoldings.bulkCreate(ObjArray);
};
exports.addSchemeHoldings = addSchemeHoldings;
const getSchemeMaster = (pageSize, pageNo) => {
    return scheme_master_model_1.SchemeMaster.findAll({
        limit: pageSize,
        offset: (pageNo - 1) * Number(pageSize),
        order: [["id", "DESC"]],
    });
};
exports.getSchemeMaster = getSchemeMaster;
const getSchemeMasterCount = () => {
    return scheme_master_model_1.SchemeMaster.count();
};
exports.getSchemeMasterCount = getSchemeMasterCount;
const getSchemeMasterCountfilter = () => {
    return scheme_master_model_1.SchemeMaster.count();
};
exports.getSchemeMasterCountfilter = getSchemeMasterCountfilter;
const createSchemeMaster = (data, t) => {
    return scheme_master_model_1.SchemeMaster.create(data, { transaction: t });
};
exports.createSchemeMaster = createSchemeMaster;
const updateSchemeMaster = (data, isin, t) => {
    return scheme_master_model_1.SchemeMaster.update(data, { where: { schemeISIN: isin }, transaction: t });
};
exports.updateSchemeMaster = updateSchemeMaster;
const updateSchemeMasterById = (data, schemeId) => {
    return scheme_master_model_1.SchemeMaster.update(data, {
        where: {
            id: schemeId
        },
    });
};
exports.updateSchemeMasterById = updateSchemeMasterById;
const updateExternalAccountDetailsById = (data, id) => {
    return external_account_detail_model_1.ExternalAccountDetail.update(data, {
        where: {
            id: id
        },
    });
};
exports.updateExternalAccountDetailsById = updateExternalAccountDetailsById;
const getSchemeFundManagers = (schemeISIN) => {
    return scheme_fund_managers_model_1.SchemeFundManagers.findAll({
        where: {
            scheme_isin: schemeISIN
        }
    });
};
exports.getSchemeFundManagers = getSchemeFundManagers;
const getFundManagersbyMangerId = (ManagerId) => {
    return fund_managers_master_model_1.FundManagersMaster
        .findOne({
        where: {
            ms_managerId: ManagerId
        }
    });
};
exports.getFundManagersbyMangerId = getFundManagersbyMangerId;
const createFundManager = (obj) => {
    return fund_managers_master_model_1.FundManagersMaster.create(obj);
};
exports.createFundManager = createFundManager;
const createSchemeFundManager = (obj) => {
    return scheme_fund_managers_model_1.SchemeFundManagers.create(obj);
};
exports.createSchemeFundManager = createSchemeFundManager;
const getScheme_marketcapalloc = (schemeISIN, mstarId) => {
    return scheme_marketcapalloc_model_1.SchemeMarketCapAlloc.findOne({
        where: {
            scheme_isin: schemeISIN,
            mstar_id: mstarId
        }
    });
};
exports.getScheme_marketcapalloc = getScheme_marketcapalloc;
const destroyScheme_historical_allocation = (schemeISIN, assetalloc_asondate) => {
    return scheme_historical_allocation_model_1.SchemeHistoricalAllocation.destroy({
        where: {
            isin: schemeISIN,
            as_on_date: assetalloc_asondate
        }
    });
};
exports.destroyScheme_historical_allocation = destroyScheme_historical_allocation;
const createBulkScheme_historical_allocation = (data) => {
    return scheme_historical_allocation_model_1.SchemeHistoricalAllocation.bulkCreate(data);
};
exports.createBulkScheme_historical_allocation = createBulkScheme_historical_allocation;
const createScheme_marketcapalloc = (obj) => {
    return scheme_marketcapalloc_model_1.SchemeMarketCapAlloc.create(obj);
};
exports.createScheme_marketcapalloc = createScheme_marketcapalloc;
const updateScheme_marketcapalloc = (marketCapAllocObj, schemeMarketCapAllocObj) => {
    return scheme_marketcapalloc_model_1.SchemeMarketCapAlloc.update(marketCapAllocObj, {
        where: {
            marketcap_id: schemeMarketCapAllocObj?.marketcap_id
        }
    });
};
exports.updateScheme_marketcapalloc = updateScheme_marketcapalloc;
const getSchemePerformance = (schemeISIN) => {
    return scheme_performance_model_1.SchemePerformance.findOne({
        where: {
            ISIN: schemeISIN
        }
    });
};
exports.getSchemePerformance = getSchemePerformance;
const createSchemePerformance = (data) => {
    return scheme_performance_model_1.SchemePerformance.create(data);
};
exports.createSchemePerformance = createSchemePerformance;
const updateSchemePerformance = (data, schemePerformanceDetailId) => {
    return scheme_performance_model_1.SchemePerformance.update(data, {
        where: {
            id: schemePerformanceDetailId
        }
    });
};
exports.updateSchemePerformance = updateSchemePerformance;
const createSchemeHistoricalNav = (data) => {
    return scheme_historical_nav_model_1.SchemeHistoricalNav.create(data);
};
exports.createSchemeHistoricalNav = createSchemeHistoricalNav;
const bulkCreateSchemeHistoricalNav = (data) => {
    return scheme_historical_nav_model_1.SchemeHistoricalNav.bulkCreate(data);
};
exports.bulkCreateSchemeHistoricalNav = bulkCreateSchemeHistoricalNav;
const findSchemeHistoricalNav = (schemeId) => {
    return scheme_historical_nav_model_1.SchemeHistoricalNav.findOne({
        where: {
            scheme_id: schemeId
        },
        order: [['Value_Date', 'DESC']],
    });
};
exports.findSchemeHistoricalNav = findSchemeHistoricalNav;
const getSchemeRiskRatio = (schemeISIN) => {
    return scheme_riskratio_model_1.SchemeRiskRatio.findOne({
        where: {
            ISIN: schemeISIN
        }
    });
};
exports.getSchemeRiskRatio = getSchemeRiskRatio;
const createSchemeRiskRatio = (data) => {
    return scheme_riskratio_model_1.SchemeRiskRatio.create(data);
};
exports.createSchemeRiskRatio = createSchemeRiskRatio;
const updateSchemeRiskRatio = (data, schemeRiskRatioDetailId) => {
    return scheme_performance_model_1.SchemePerformance.update(data, {
        where: {
            id: schemeRiskRatioDetailId
        }
    });
};
exports.updateSchemeRiskRatio = updateSchemeRiskRatio;
const getSubCategoryBYMSName = (msCategoryName) => {
    return scheme_subcategory_model_1.SchemeSubcategory.findOne({
        where: {
            msname: msCategoryName
        }
    });
};
exports.getSubCategoryBYMSName = getSubCategoryBYMSName;
const createSubCategory = (data, t) => {
    return scheme_subcategory_model_1.SchemeSubcategory.create(data, { transaction: t });
};
exports.createSubCategory = createSubCategory;
const getBanchMarkByName = (benchMarkName) => {
    return scheme_benchmark_master_model_1.SchemeBenchmarksMaster.findOne({
        where: {
            benchmark_name: benchMarkName
        },
    });
};
exports.getBanchMarkByName = getBanchMarkByName;
const createBanchMark = (data, t) => {
    return scheme_benchmark_master_model_1.SchemeBenchmarksMaster.create(data, { transaction: t });
};
exports.createBanchMark = createBanchMark;
const createBanchMarkMapping = (data, t) => {
    return scheme_benchmark_mapping_model_1.SchemeBenchmarksMapping.create(data, { transaction: t });
};
exports.createBanchMarkMapping = createBanchMarkMapping;
const getAMCByamc_reg_name = (amcName) => {
    return amc_master_model_1.AMCMaster.findOne({
        where: {
            amc_reg_name: amcName,
            isActive: true
        }
    });
};
exports.getAMCByamc_reg_name = getAMCByamc_reg_name;
const createAMC = (data, t) => {
    return amc_master_model_1.AMCMaster.create(data, { transaction: t });
};
exports.createAMC = createAMC;
const updateAMC = (data, amcId) => {
    return amc_master_model_1.AMCMaster.update(data, {
        where: {
            id: amcId
        }
    });
};
exports.updateAMC = updateAMC;
const getBanchMarkMapping = (benchmark_id, schemeISIN) => {
    return scheme_benchmark_mapping_model_1.SchemeBenchmarksMapping.findOne({
        where: {
            benchmark_id_FK: benchmark_id,
            schemeISIN: schemeISIN
        }
    });
};
exports.getBanchMarkMapping = getBanchMarkMapping;
const createNFOSchemeMaster = (data, t) => {
    return nfo_scheme_master_model_1.NFOSchemeMaster.create(data, { transaction: t });
};
exports.createNFOSchemeMaster = createNFOSchemeMaster;
const findNFOSchemeMaster = (data, t) => {
    return nfo_scheme_master_model_1.NFOSchemeMaster.findOne({
        where: {
            schemeISIN: data.schemeISIN
        },
        transaction: t
    });
};
exports.findNFOSchemeMaster = findNFOSchemeMaster;
const updateNFOSchemeMaster = (data, t) => {
    return nfo_scheme_master_model_1.NFOSchemeMaster.update(data, {
        where: {
            schemeISIN: data.schemeISIN
        },
        transaction: t
    });
};
exports.updateNFOSchemeMaster = updateNFOSchemeMaster;

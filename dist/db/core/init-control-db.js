"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CountryMaster = exports.OtpDetail = exports.ExternalAccountDetail = exports.InvestorRegistration = exports.InvestorCart = exports.MfuFundScheme = exports.MfuAccessToken = exports.GoalPlanUserAlloc = exports.GoalPlanAllocationLumpsum = exports.GoalPlanAllocationSIP = exports.GoalPlan = exports.SubCategoryErr = exports.GoalPlanAlloc = exports.UserRiskProfileDetail = exports.UserRiskProfile = exports.RiskProfileAnswer = exports.RiskProfileQuestion = exports.RiskCategory = exports.GoalType = exports.FundManagersMaster = exports.AMCMaster = exports.SchemeSubcategory = exports.SchemeSubcategoryReturns = exports.SchemeSubcategoryAvg = exports.SchemeRiskRatio = exports.SchemePerformance = exports.SchemeOverallRank = exports.SchemeOption = exports.SchemeMaster = exports.SchemeMarketCapAlloc = exports.SchemeHoldings = exports.SchemeHistoricalNav = exports.SchemeHistoricalAllocation = exports.SchemeFundManager = exports.SchemeFundManagerHistory = exports.SchemeFundManagers = exports.SchemeFileMaster = exports.SchemeCategory = exports.SchemeCapitalInflow = exports.SchemeBenchmarksValues = exports.SchemeBenchmarksMaster = exports.SchemeBenchmarksMapping = exports.ActivityLogs = exports.UserMapping = exports.BackOfficeRegistration = exports.RMRegistration = exports.Users = exports.UserType = exports.Role = exports.Menu = void 0;
exports.NFOSchemeMaster = exports.ARNMaster = exports.MfuTransactionAuditLog = exports.MfuTransaction = exports.RmInvestorMapping = exports.PartnerInvestorMapping = exports.RmPartnerMapping = exports.ApplicationActivityLogs = exports.InvestorPortfolio = exports.InvestorAccountHolding = exports.Mandate = exports.CanRegisterResponse = exports.NomineeIdentity = exports.WithoutKYCFundExplore = exports.NomineeGuardianRelationship = exports.NominineeRelationshipType = exports.BankProof = exports.TestingMfuCanMaster = exports.AnnuaIincomeMaster = exports.IncomeSource = exports.OccupationMaster = exports.UserRegistration = exports.PersonalDocuments = exports.AdminFundExploreFilter = exports.KYCPincode = exports.AadhaarVerification = exports.PartnerAadhaarOtpResDtl = exports.PartnerAadhaarOtpReqDtl = exports.PartnerAdhaarResDtl = exports.PartnerAdhaarReqDtl = exports.OtpLog = exports.NomineeDetail = exports.BankMaster = exports.BankAccountDetail = exports.InvestorDeclaration = exports.TaxStatus = exports.RelationshipProof = exports.RelationshipPrimaryHolder = exports.MobileRelation = exports.MaritalStatus = exports.Gender = exports.AddressDetail = exports.AddressType = exports.StateMaster = void 0;
exports.initControlDB = initControlDB;
const user_model_1 = require("../../routes/user/user-model");
Object.defineProperty(exports, "Users", { enumerable: true, get: function () { return user_model_1.Users; } });
const usertype_model_1 = require("../../routes/user/usertype-model");
Object.defineProperty(exports, "UserType", { enumerable: true, get: function () { return usertype_model_1.UserType; } });
const rm_registration_model_1 = require("../../routes/user/rm-registration-model");
Object.defineProperty(exports, "RMRegistration", { enumerable: true, get: function () { return rm_registration_model_1.RMRegistration; } });
const back_office_registration_model_1 = require("../../routes/user/back-office-registration-model");
Object.defineProperty(exports, "BackOfficeRegistration", { enumerable: true, get: function () { return back_office_registration_model_1.BackOfficeRegistration; } });
const role_model_1 = require("../../routes/role/role-model");
Object.defineProperty(exports, "Role", { enumerable: true, get: function () { return role_model_1.Role; } });
const menu_model_1 = require("../../routes/menu/menu-model");
Object.defineProperty(exports, "Menu", { enumerable: true, get: function () { return menu_model_1.Menu; } });
const user_mapping_model_1 = require("../../routes/user/user-mapping-model");
Object.defineProperty(exports, "UserMapping", { enumerable: true, get: function () { return user_mapping_model_1.UserMapping; } });
const activitylogs_model_1 = require("../../routes/activitylogs/activitylogs-model");
Object.defineProperty(exports, "ActivityLogs", { enumerable: true, get: function () { return activitylogs_model_1.ActivityLogs; } });
const scheme_benchmark_mapping_model_1 = require("../../routes/scheme/scheme_benchmark_mapping.model");
Object.defineProperty(exports, "SchemeBenchmarksMapping", { enumerable: true, get: function () { return scheme_benchmark_mapping_model_1.SchemeBenchmarksMapping; } });
const scheme_benchmark_master_model_1 = require("../../routes/scheme/scheme_benchmark_master.model");
Object.defineProperty(exports, "SchemeBenchmarksMaster", { enumerable: true, get: function () { return scheme_benchmark_master_model_1.SchemeBenchmarksMaster; } });
const scheme_benchmarks_values_model_1 = require("../../routes/scheme/scheme_benchmarks_values.model");
Object.defineProperty(exports, "SchemeBenchmarksValues", { enumerable: true, get: function () { return scheme_benchmarks_values_model_1.SchemeBenchmarksValues; } });
const scheme_capital_inflow_model_1 = require("../../routes/scheme/scheme_capital_inflow.model");
Object.defineProperty(exports, "SchemeCapitalInflow", { enumerable: true, get: function () { return scheme_capital_inflow_model_1.SchemeCapitalInflow; } });
const scheme_category_model_1 = require("../../routes/scheme/scheme_category.model");
Object.defineProperty(exports, "SchemeCategory", { enumerable: true, get: function () { return scheme_category_model_1.SchemeCategory; } });
const scheme_file_master_model_1 = require("../../routes/scheme/scheme_file_master.model");
Object.defineProperty(exports, "SchemeFileMaster", { enumerable: true, get: function () { return scheme_file_master_model_1.SchemeFileMaster; } });
const scheme_fund_managers_model_1 = require("../../routes/scheme/scheme_fund_managers.model");
Object.defineProperty(exports, "SchemeFundManagers", { enumerable: true, get: function () { return scheme_fund_managers_model_1.SchemeFundManagers; } });
const scheme_fundmanager_history_model_1 = require("../../routes/scheme/scheme_fundmanager_history.model");
Object.defineProperty(exports, "SchemeFundManagerHistory", { enumerable: true, get: function () { return scheme_fundmanager_history_model_1.SchemeFundManagerHistory; } });
const scheme_fundmanagers_model_1 = require("../../routes/scheme/scheme_fundmanagers.model");
Object.defineProperty(exports, "SchemeFundManager", { enumerable: true, get: function () { return scheme_fundmanagers_model_1.SchemeFundManager; } });
const scheme_historical_allocation_model_1 = require("../../routes/scheme/scheme_historical_allocation.model");
Object.defineProperty(exports, "SchemeHistoricalAllocation", { enumerable: true, get: function () { return scheme_historical_allocation_model_1.SchemeHistoricalAllocation; } });
const scheme_historical_nav_model_1 = require("../../routes/scheme/scheme_historical_nav.model");
Object.defineProperty(exports, "SchemeHistoricalNav", { enumerable: true, get: function () { return scheme_historical_nav_model_1.SchemeHistoricalNav; } });
const scheme_holdings_model_1 = require("../../routes/scheme/scheme_holdings.model");
Object.defineProperty(exports, "SchemeHoldings", { enumerable: true, get: function () { return scheme_holdings_model_1.SchemeHoldings; } });
const scheme_marketcapalloc_model_1 = require("../../routes/scheme/scheme_marketcapalloc.model");
Object.defineProperty(exports, "SchemeMarketCapAlloc", { enumerable: true, get: function () { return scheme_marketcapalloc_model_1.SchemeMarketCapAlloc; } });
const scheme_master_model_1 = require("../../routes/scheme/scheme_master.model");
Object.defineProperty(exports, "SchemeMaster", { enumerable: true, get: function () { return scheme_master_model_1.SchemeMaster; } });
const scheme_option_model_1 = require("../../routes/scheme/scheme_option.model");
Object.defineProperty(exports, "SchemeOption", { enumerable: true, get: function () { return scheme_option_model_1.SchemeOption; } });
const scheme_overallrank_model_1 = require("../../routes/scheme/scheme_overallrank.model");
Object.defineProperty(exports, "SchemeOverallRank", { enumerable: true, get: function () { return scheme_overallrank_model_1.SchemeOverallRank; } });
const scheme_performance_model_1 = require("../../routes/scheme/scheme_performance.model");
Object.defineProperty(exports, "SchemePerformance", { enumerable: true, get: function () { return scheme_performance_model_1.SchemePerformance; } });
const scheme_riskratio_model_1 = require("../../routes/scheme/scheme_riskratio.model");
Object.defineProperty(exports, "SchemeRiskRatio", { enumerable: true, get: function () { return scheme_riskratio_model_1.SchemeRiskRatio; } });
const scheme_subcategory_avg_model_1 = require("../../routes/scheme/scheme_subcategory_avg.model");
Object.defineProperty(exports, "SchemeSubcategoryAvg", { enumerable: true, get: function () { return scheme_subcategory_avg_model_1.SchemeSubcategoryAvg; } });
const scheme_subcategory_returns_model_1 = require("../../routes/scheme/scheme_subcategory_returns.model");
Object.defineProperty(exports, "SchemeSubcategoryReturns", { enumerable: true, get: function () { return scheme_subcategory_returns_model_1.SchemeSubcategoryReturns; } });
const scheme_subcategory_model_1 = require("../../routes/scheme/scheme_subcategory.model");
Object.defineProperty(exports, "SchemeSubcategory", { enumerable: true, get: function () { return scheme_subcategory_model_1.SchemeSubcategory; } });
const amc_master_model_1 = require("../../routes/amc_master/amc_master-model");
Object.defineProperty(exports, "AMCMaster", { enumerable: true, get: function () { return amc_master_model_1.AMCMaster; } });
const fund_managers_master_model_1 = require("../../routes/fund_managers_master/fund_managers_master.model");
Object.defineProperty(exports, "FundManagersMaster", { enumerable: true, get: function () { return fund_managers_master_model_1.FundManagersMaster; } });
const goal_type_model_1 = require("./../../routes/goal-planning/goal-type-model");
Object.defineProperty(exports, "GoalType", { enumerable: true, get: function () { return goal_type_model_1.GoalType; } });
const risk_category_model_1 = require("../../routes/risk-profile/risk-category-model");
Object.defineProperty(exports, "RiskCategory", { enumerable: true, get: function () { return risk_category_model_1.RiskCategory; } });
const risk_profile_question_model_1 = require("../../routes/risk-profile/risk-profile-question-model");
Object.defineProperty(exports, "RiskProfileQuestion", { enumerable: true, get: function () { return risk_profile_question_model_1.RiskProfileQuestion; } });
const risk_profile_answer_model_1 = require("../../routes/risk-profile/risk-profile-answer-model");
Object.defineProperty(exports, "RiskProfileAnswer", { enumerable: true, get: function () { return risk_profile_answer_model_1.RiskProfileAnswer; } });
const user_risk_profile_model_1 = require("../../routes/risk-profile/user-risk-profile-model");
Object.defineProperty(exports, "UserRiskProfile", { enumerable: true, get: function () { return user_risk_profile_model_1.UserRiskProfile; } });
const user_risk_profile_detail_model_1 = require("../../routes/risk-profile/user-risk-profile-detail-model");
Object.defineProperty(exports, "UserRiskProfileDetail", { enumerable: true, get: function () { return user_risk_profile_detail_model_1.UserRiskProfileDetail; } });
const goal_plan_alloc_model_1 = require("../../routes/goal-planning/goal_plan_alloc-model");
Object.defineProperty(exports, "GoalPlanAlloc", { enumerable: true, get: function () { return goal_plan_alloc_model_1.GoalPlanAlloc; } });
const sub_category_err_model_1 = require("../../routes/scheme/sub_category_err.model");
Object.defineProperty(exports, "SubCategoryErr", { enumerable: true, get: function () { return sub_category_err_model_1.SubCategoryErr; } });
const goal_plan_model_1 = require("../../routes/goal-planning/goal-plan-model");
Object.defineProperty(exports, "GoalPlan", { enumerable: true, get: function () { return goal_plan_model_1.GoalPlan; } });
const Goal_plan_allocation_sip_model_1 = require("../../routes/goal-planning/Goal-plan-allocation-sip-model");
Object.defineProperty(exports, "GoalPlanAllocationSIP", { enumerable: true, get: function () { return Goal_plan_allocation_sip_model_1.GoalPlanAllocationSIP; } });
const goal_plan_allocation_lumpsum_model_1 = require("../../routes/goal-planning/goal-plan-allocation-lumpsum-model");
Object.defineProperty(exports, "GoalPlanAllocationLumpsum", { enumerable: true, get: function () { return goal_plan_allocation_lumpsum_model_1.GoalPlanAllocationLumpsum; } });
const goal_plan_user_alloc_model_1 = require("../../routes/goal-planning/goal-plan-user-alloc-model");
Object.defineProperty(exports, "GoalPlanUserAlloc", { enumerable: true, get: function () { return goal_plan_user_alloc_model_1.GoalPlanUserAlloc; } });
const investor_cart_model_1 = require("../../routes/cart/investor-cart-model");
Object.defineProperty(exports, "InvestorCart", { enumerable: true, get: function () { return investor_cart_model_1.InvestorCart; } });
const user_basic_detail_model_1 = require("../../routes/kyc-flow/user_basic_detail-model");
Object.defineProperty(exports, "InvestorRegistration", { enumerable: true, get: function () { return user_basic_detail_model_1.InvestorRegistration; } });
const external_account_detail_model_1 = require("../../routes/kyc-flow/external_account_detail-model");
Object.defineProperty(exports, "ExternalAccountDetail", { enumerable: true, get: function () { return external_account_detail_model_1.ExternalAccountDetail; } });
const otp_detail_model_1 = require("../../routes/user/otp-detail-model");
Object.defineProperty(exports, "OtpDetail", { enumerable: true, get: function () { return otp_detail_model_1.OtpDetail; } });
const country_master_model_1 = require("../../routes/country_master/country_master-model");
Object.defineProperty(exports, "CountryMaster", { enumerable: true, get: function () { return country_master_model_1.CountryMaster; } });
const state_master_model_1 = require("../../routes/state_master/state_master-model");
Object.defineProperty(exports, "StateMaster", { enumerable: true, get: function () { return state_master_model_1.StateMaster; } });
const address_type_model_1 = require("../../routes/address_type/address_type_model");
Object.defineProperty(exports, "AddressType", { enumerable: true, get: function () { return address_type_model_1.AddressType; } });
const address_detail_model_1 = require("../../routes/kyc-flow/address-detail-model");
Object.defineProperty(exports, "AddressDetail", { enumerable: true, get: function () { return address_detail_model_1.AddressDetail; } });
const gender_model_1 = require("../../routes/kyc-flow/gender-model");
Object.defineProperty(exports, "Gender", { enumerable: true, get: function () { return gender_model_1.Gender; } });
const marital_status_model_1 = require("../../routes/kyc-flow/marital-status-model");
Object.defineProperty(exports, "MaritalStatus", { enumerable: true, get: function () { return marital_status_model_1.MaritalStatus; } });
const mobile_relation_model_1 = require("../../routes/kyc-flow/mobile-relation-model");
Object.defineProperty(exports, "MobileRelation", { enumerable: true, get: function () { return mobile_relation_model_1.MobileRelation; } });
const relationship_primary_holder_model_1 = require("../../routes/kyc-flow/relationship-primary-holder-model");
Object.defineProperty(exports, "RelationshipPrimaryHolder", { enumerable: true, get: function () { return relationship_primary_holder_model_1.RelationshipPrimaryHolder; } });
const relationship_proof_model_1 = require("../../routes/kyc-flow/relationship-proof-model");
Object.defineProperty(exports, "RelationshipProof", { enumerable: true, get: function () { return relationship_proof_model_1.RelationshipProof; } });
const tax_status_model_1 = require("../../routes/kyc-flow/tax-status-model");
Object.defineProperty(exports, "TaxStatus", { enumerable: true, get: function () { return tax_status_model_1.TaxStatus; } });
const invester_declaration_model_1 = require("../../routes/kyc-flow/invester_declaration-model");
Object.defineProperty(exports, "InvestorDeclaration", { enumerable: true, get: function () { return invester_declaration_model_1.InvestorDeclaration; } });
const bank_account_detail_model_1 = require("../../routes/kyc-flow/bank-account-detail-model");
Object.defineProperty(exports, "BankAccountDetail", { enumerable: true, get: function () { return bank_account_detail_model_1.BankAccountDetail; } });
const nominee_detail_model_1 = require("../../routes/kyc-flow/nominee-detail-model");
Object.defineProperty(exports, "NomineeDetail", { enumerable: true, get: function () { return nominee_detail_model_1.NomineeDetail; } });
const mfu_model_1 = require("../../routes/mfu/mfu-model");
Object.defineProperty(exports, "MfuAccessToken", { enumerable: true, get: function () { return mfu_model_1.MfuAccessToken; } });
Object.defineProperty(exports, "MfuFundScheme", { enumerable: true, get: function () { return mfu_model_1.MfuFundScheme; } });
const personal_documents_model_1 = require("../../routes/kyc-flow/personal_documents-model");
Object.defineProperty(exports, "PersonalDocuments", { enumerable: true, get: function () { return personal_documents_model_1.PersonalDocuments; } });
const kyc_pincode_model_1 = require("../../routes/kyc-flow/kyc-pincode-model");
Object.defineProperty(exports, "KYCPincode", { enumerable: true, get: function () { return kyc_pincode_model_1.KYCPincode; } });
const admin_fund_filter_model_1 = require("../../routes/scheme/admin-fund-filter-model");
Object.defineProperty(exports, "AdminFundExploreFilter", { enumerable: true, get: function () { return admin_fund_filter_model_1.AdminFundExploreFilter; } });
const occupation_model_1 = require("../../routes/kyc-flow/occupation-model");
Object.defineProperty(exports, "OccupationMaster", { enumerable: true, get: function () { return occupation_model_1.OccupationMaster; } });
const incomeSource_model_1 = require("../../routes/kyc-flow/incomeSource-model");
Object.defineProperty(exports, "IncomeSource", { enumerable: true, get: function () { return incomeSource_model_1.IncomeSource; } });
const annual_income_master_model_1 = require("../../routes/kyc-flow/annual-income-master-model");
Object.defineProperty(exports, "AnnuaIincomeMaster", { enumerable: true, get: function () { return annual_income_master_model_1.AnnuaIincomeMaster; } });
const bank_proof_model_1 = require("../../routes/kyc-flow/bank-proof-model");
Object.defineProperty(exports, "BankProof", { enumerable: true, get: function () { return bank_proof_model_1.BankProof; } });
const nominee_relationship_type_model_1 = require("../../routes/kyc-flow/nominee-relationship-type-model");
Object.defineProperty(exports, "NominineeRelationshipType", { enumerable: true, get: function () { return nominee_relationship_type_model_1.NominineeRelationshipType; } });
const nominee_guardian_relationship_model_1 = require("../../routes/kyc-flow/nominee-guardian-relationship-model");
Object.defineProperty(exports, "NomineeGuardianRelationship", { enumerable: true, get: function () { return nominee_guardian_relationship_model_1.NomineeGuardianRelationship; } });
//Addition by Aditya Gupta
const can_register_response_dtl_1 = require("../../routes/mfu/can-register-response-dtl");
Object.defineProperty(exports, "CanRegisterResponse", { enumerable: true, get: function () { return can_register_response_dtl_1.CanRegisterResponse; } });
//added by rakesh sinha for mfu related models
const mandate_model_1 = require("../../routes/mfu/mandate-model");
Object.defineProperty(exports, "Mandate", { enumerable: true, get: function () { return mandate_model_1.Mandate; } });
const mfu_transaction_model_1 = require("../../routes/mfu/mfu-transaction.model");
Object.defineProperty(exports, "MfuTransaction", { enumerable: true, get: function () { return mfu_transaction_model_1.MfuTransaction; } });
Object.defineProperty(exports, "MfuTransactionAuditLog", { enumerable: true, get: function () { return mfu_transaction_model_1.MfuTransactionAuditLog; } });
//added by rakesh sinha for mfu related models
//added by Aditya
//cashfree and partner modal
const otplog_model_1 = require("../../routes/partner/otplog.model");
Object.defineProperty(exports, "OtpLog", { enumerable: true, get: function () { return otplog_model_1.OtpLog; } });
const partner_adhaar_req_model_1 = require("../../routes/partner/partner-adhaar-req-model");
Object.defineProperty(exports, "PartnerAdhaarReqDtl", { enumerable: true, get: function () { return partner_adhaar_req_model_1.PartnerAdhaarReqDtl; } });
const partner_adhaar_resp_model_1 = require("../../routes/partner/partner-adhaar-resp-model");
Object.defineProperty(exports, "PartnerAdhaarResDtl", { enumerable: true, get: function () { return partner_adhaar_resp_model_1.PartnerAdhaarResDtl; } });
const partner_adhaar_otp_req_model_1 = require("../../routes/partner/partner-adhaar-otp-req-model");
Object.defineProperty(exports, "PartnerAadhaarOtpReqDtl", { enumerable: true, get: function () { return partner_adhaar_otp_req_model_1.PartnerAadhaarOtpReqDtl; } });
const partner_adhaar_otp_resp_model_1 = require("../../routes/partner/partner-adhaar-otp-resp-model");
Object.defineProperty(exports, "PartnerAadhaarOtpResDtl", { enumerable: true, get: function () { return partner_adhaar_otp_resp_model_1.PartnerAadhaarOtpResDtl; } });
const partner_adhaar_detail_model_1 = require("../../routes/partner/partner-adhaar-detail-model");
Object.defineProperty(exports, "AadhaarVerification", { enumerable: true, get: function () { return partner_adhaar_detail_model_1.AadhaarVerification; } });
const partner_model_1 = require("../../routes/partner/partner-model");
Object.defineProperty(exports, "UserRegistration", { enumerable: true, get: function () { return partner_model_1.UserRegistration; } });
const wo_kyc_fund_explore_model_1 = require("../../routes/wo-kyc-fund-explore/wo-kyc-fund-explore-model");
Object.defineProperty(exports, "WithoutKYCFundExplore", { enumerable: true, get: function () { return wo_kyc_fund_explore_model_1.WithoutKYCFundExplore; } });
const nominee_identity_model_1 = require("../../routes/kyc-flow/nominee-identity-model");
Object.defineProperty(exports, "NomineeIdentity", { enumerable: true, get: function () { return nominee_identity_model_1.NomineeIdentity; } });
const testing_mfu_can_master_1 = require("../../routes/partner/testing_mfu_can_master");
Object.defineProperty(exports, "TestingMfuCanMaster", { enumerable: true, get: function () { return testing_mfu_can_master_1.TestingMfuCanMaster; } });
const bank_master_model_1 = require("../../routes/kyc-flow/bank-master-model");
Object.defineProperty(exports, "BankMaster", { enumerable: true, get: function () { return bank_master_model_1.BankMaster; } });
const investor_account_holding_model_1 = require("../../routes/investor/investor-account-holding.model");
Object.defineProperty(exports, "InvestorAccountHolding", { enumerable: true, get: function () { return investor_account_holding_model_1.InvestorAccountHolding; } });
const investor_portfolio_model_1 = require("../../routes/investor/investor-portfolio.model");
Object.defineProperty(exports, "InvestorPortfolio", { enumerable: true, get: function () { return investor_portfolio_model_1.InvestorPortfolio; } });
const application_activity_logs_model_1 = require("../../routes/activitylogs/application-activity-logs.model");
Object.defineProperty(exports, "ApplicationActivityLogs", { enumerable: true, get: function () { return application_activity_logs_model_1.ApplicationActivityLogs; } });
const rm_partner_model_1 = require("../../routes/mapping_role/rm-partner-model");
Object.defineProperty(exports, "RmPartnerMapping", { enumerable: true, get: function () { return rm_partner_model_1.RmPartnerMapping; } });
const investor_partner_model_1 = require("../../routes/mapping_role/investor-partner-model");
Object.defineProperty(exports, "PartnerInvestorMapping", { enumerable: true, get: function () { return investor_partner_model_1.PartnerInvestorMapping; } });
const investor_rm_model_1 = require("../../routes/mapping_role/investor-rm-model");
Object.defineProperty(exports, "RmInvestorMapping", { enumerable: true, get: function () { return investor_rm_model_1.RmInvestorMapping; } });
const arn_model_1 = require("../../routes/arn-master/arn-model");
Object.defineProperty(exports, "ARNMaster", { enumerable: true, get: function () { return arn_model_1.ARNMaster; } });
const nfo_scheme_master_model_1 = require("../../routes/scheme/nfo-scheme-master-model");
Object.defineProperty(exports, "NFOSchemeMaster", { enumerable: true, get: function () { return nfo_scheme_master_model_1.NFOSchemeMaster; } });
const constant_1 = require("../../utils/constant");
function initControlDB(sequelize) {
    activitylogs_model_1.ActivityLogs.initModel(sequelize);
    role_model_1.Role.initModel(sequelize);
    user_model_1.Users.initModel(sequelize);
    rm_registration_model_1.RMRegistration.initModel(sequelize);
    back_office_registration_model_1.BackOfficeRegistration.initModel(sequelize);
    menu_model_1.Menu.initModel(sequelize);
    usertype_model_1.UserType.initModel(sequelize);
    user_mapping_model_1.UserMapping.initModel(sequelize);
    scheme_benchmark_mapping_model_1.SchemeBenchmarksMapping.initModel(sequelize);
    scheme_benchmark_master_model_1.SchemeBenchmarksMaster.initModel(sequelize);
    scheme_benchmarks_values_model_1.SchemeBenchmarksValues.initModel(sequelize);
    scheme_capital_inflow_model_1.SchemeCapitalInflow.initModel(sequelize);
    scheme_category_model_1.SchemeCategory.initModel(sequelize);
    scheme_file_master_model_1.SchemeFileMaster.initModel(sequelize);
    scheme_fund_managers_model_1.SchemeFundManagers.initModel(sequelize);
    scheme_fundmanager_history_model_1.SchemeFundManagerHistory.initModel(sequelize);
    scheme_fundmanagers_model_1.SchemeFundManager.initModel(sequelize);
    scheme_historical_allocation_model_1.SchemeHistoricalAllocation.initModel(sequelize);
    scheme_historical_nav_model_1.SchemeHistoricalNav.initModel(sequelize);
    scheme_holdings_model_1.SchemeHoldings.initModel(sequelize);
    scheme_marketcapalloc_model_1.SchemeMarketCapAlloc.initModel(sequelize);
    scheme_master_model_1.SchemeMaster.initModel(sequelize);
    scheme_option_model_1.SchemeOption.initModel(sequelize);
    scheme_overallrank_model_1.SchemeOverallRank.initModel(sequelize);
    scheme_performance_model_1.SchemePerformance.initModel(sequelize);
    scheme_riskratio_model_1.SchemeRiskRatio.initModel(sequelize);
    scheme_subcategory_avg_model_1.SchemeSubcategoryAvg.initModel(sequelize);
    scheme_subcategory_returns_model_1.SchemeSubcategoryReturns.initModel(sequelize);
    scheme_subcategory_model_1.SchemeSubcategory.initModel(sequelize);
    amc_master_model_1.AMCMaster.initModel(sequelize);
    fund_managers_master_model_1.FundManagersMaster.initModel(sequelize);
    goal_type_model_1.GoalType.initModel(sequelize);
    risk_category_model_1.RiskCategory.initModel(sequelize);
    risk_profile_question_model_1.RiskProfileQuestion.initModel(sequelize);
    risk_profile_answer_model_1.RiskProfileAnswer.initModel(sequelize);
    user_risk_profile_model_1.UserRiskProfile.initModel(sequelize);
    user_risk_profile_detail_model_1.UserRiskProfileDetail.initModel(sequelize);
    goal_plan_alloc_model_1.GoalPlanAlloc.initModel(sequelize);
    sub_category_err_model_1.SubCategoryErr.initModel(sequelize);
    goal_plan_model_1.GoalPlan.initModel(sequelize);
    Goal_plan_allocation_sip_model_1.GoalPlanAllocationSIP.initModel(sequelize);
    goal_plan_allocation_lumpsum_model_1.GoalPlanAllocationLumpsum.initModel(sequelize);
    goal_plan_user_alloc_model_1.GoalPlanUserAlloc.initModel(sequelize);
    investor_cart_model_1.InvestorCart.initModel(sequelize);
    user_basic_detail_model_1.InvestorRegistration.initModel(sequelize);
    external_account_detail_model_1.ExternalAccountDetail.initModel(sequelize);
    otp_detail_model_1.OtpDetail.initModel(sequelize);
    country_master_model_1.CountryMaster.initModel(sequelize);
    state_master_model_1.StateMaster.initModel(sequelize);
    address_type_model_1.AddressType.initModel(sequelize);
    address_detail_model_1.AddressDetail.initModel(sequelize);
    mfu_model_1.MfuAccessToken.initModel(sequelize);
    mfu_model_1.MfuFundScheme.initModel(sequelize);
    gender_model_1.Gender.initModel(sequelize);
    marital_status_model_1.MaritalStatus.initModel(sequelize);
    mobile_relation_model_1.MobileRelation.initModel(sequelize);
    relationship_primary_holder_model_1.RelationshipPrimaryHolder.initModel(sequelize);
    relationship_proof_model_1.RelationshipProof.initModel(sequelize);
    tax_status_model_1.TaxStatus.initModel(sequelize);
    invester_declaration_model_1.InvestorDeclaration.initModel(sequelize);
    bank_account_detail_model_1.BankAccountDetail.initModel(sequelize);
    nominee_detail_model_1.NomineeDetail.initModel(sequelize);
    mfu_model_1.ReferenceNumber.initModel(sequelize);
    otplog_model_1.OtpLog.initModel(sequelize);
    partner_adhaar_req_model_1.PartnerAdhaarReqDtl.initModel(sequelize);
    partner_adhaar_resp_model_1.PartnerAdhaarResDtl.initModel(sequelize);
    partner_adhaar_otp_req_model_1.PartnerAadhaarOtpReqDtl.initModel(sequelize);
    partner_adhaar_otp_resp_model_1.PartnerAadhaarOtpResDtl.initModel(sequelize);
    partner_adhaar_detail_model_1.AadhaarVerification.initModel(sequelize);
    mfu_model_1.ReferenceNumber.initModel(sequelize);
    personal_documents_model_1.PersonalDocuments.initModel(sequelize);
    kyc_pincode_model_1.KYCPincode.initModel(sequelize);
    admin_fund_filter_model_1.AdminFundExploreFilter.initModel(sequelize);
    occupation_model_1.OccupationMaster.initModel(sequelize);
    incomeSource_model_1.IncomeSource.initModel(sequelize);
    annual_income_master_model_1.AnnuaIincomeMaster.initModel(sequelize);
    bank_proof_model_1.BankProof.initModel(sequelize);
    nominee_relationship_type_model_1.NominineeRelationshipType.initModel(sequelize);
    nominee_guardian_relationship_model_1.NomineeGuardianRelationship.initModel(sequelize);
    partner_model_1.UserRegistration.initModel(sequelize);
    testing_mfu_can_master_1.TestingMfuCanMaster.initModel(sequelize);
    wo_kyc_fund_explore_model_1.WithoutKYCFundExplore.initModel(sequelize);
    nominee_identity_model_1.NomineeIdentity.initModel(sequelize);
    can_register_response_dtl_1.CanRegisterResponse.initModel(sequelize);
    mandate_model_1.Mandate.initModel(sequelize);
    investor_account_holding_model_1.InvestorAccountHolding.initModel(sequelize);
    bank_master_model_1.BankMaster.initModel(sequelize);
    investor_portfolio_model_1.InvestorPortfolio.initModel(sequelize);
    application_activity_logs_model_1.ApplicationActivityLogs.initModel(sequelize);
    rm_partner_model_1.RmPartnerMapping.initModel(sequelize);
    investor_partner_model_1.PartnerInvestorMapping.initModel(sequelize);
    investor_rm_model_1.RmInvestorMapping.initModel(sequelize);
    mfu_transaction_model_1.MfuTransaction.initModel(sequelize);
    mfu_transaction_model_1.MfuTransactionAuditLog.initModel(sequelize);
    arn_model_1.ARNMaster.initModel(sequelize);
    nfo_scheme_master_model_1.NFOSchemeMaster.initModel(sequelize);
    //User and Role Association
    user_model_1.Users.belongsTo(role_model_1.Role, {
        as: "role",
        foreignKey: "roleId",
    });
    role_model_1.Role.hasMany(user_model_1.Users, {
        as: "users",
        foreignKey: "roleId",
    });
    user_mapping_model_1.UserMapping.belongsTo(user_model_1.Users, {
        foreignKey: "user_id",
    });
    user_model_1.Users.hasMany(user_mapping_model_1.UserMapping, {
        foreignKey: "user_id",
    });
    user_mapping_model_1.UserMapping.belongsTo(role_model_1.Role, {
        foreignKey: "role_id",
    });
    role_model_1.Role.hasMany(user_mapping_model_1.UserMapping, {
        foreignKey: "role_id",
    });
    user_mapping_model_1.UserMapping.belongsTo(rm_registration_model_1.RMRegistration, {
        foreignKey: "ref_id",
        constraints: false
    });
    rm_registration_model_1.RMRegistration.hasMany(user_mapping_model_1.UserMapping, {
        foreignKey: "ref_id",
        scope: {
            userType_id: constant_1.USER_TYPE.RM
        },
        constraints: false
    });
    user_mapping_model_1.UserMapping.belongsTo(usertype_model_1.UserType, {
        foreignKey: "userType_id",
    });
    usertype_model_1.UserType.hasMany(user_mapping_model_1.UserMapping, {
        foreignKey: "userType_id",
    });
    //User and Role Association
    //User and ActivityLogs Association
    user_model_1.Users.hasMany(activitylogs_model_1.ActivityLogs, {
        foreignKey: "userId",
    });
    activitylogs_model_1.ActivityLogs.belongsTo(user_model_1.Users, {
        foreignKey: "userId",
    });
    amc_master_model_1.AMCMaster.hasMany(scheme_master_model_1.SchemeMaster, {
        foreignKey: "amc_id",
    });
    scheme_master_model_1.SchemeMaster.belongsTo(amc_master_model_1.AMCMaster, {
        foreignKey: "amc_id",
    });
    //InvestorRegistration and AccountHoldings Association
    //SchemeBenchmarksMaster and SchemeBenchmarksMapping Association
    scheme_benchmark_master_model_1.SchemeBenchmarksMaster.hasMany(scheme_benchmark_mapping_model_1.SchemeBenchmarksMapping, {
        foreignKey: "benchmark_id_FK",
    });
    scheme_benchmark_mapping_model_1.SchemeBenchmarksMapping.belongsTo(scheme_benchmark_master_model_1.SchemeBenchmarksMaster, {
        foreignKey: "benchmark_id_FK",
    });
    //SchemeMaster and SchemeBenchmarksValues Association
    scheme_benchmark_master_model_1.SchemeBenchmarksMaster.hasMany(scheme_master_model_1.SchemeMaster, {
        foreignKey: "benchmark_id",
    });
    scheme_master_model_1.SchemeMaster.belongsTo(scheme_benchmark_master_model_1.SchemeBenchmarksMaster, {
        foreignKey: "benchmark_id",
    });
    scheme_benchmark_master_model_1.SchemeBenchmarksMaster.hasMany(scheme_benchmarks_values_model_1.SchemeBenchmarksValues, {
        foreignKey: "benchmark_id",
    });
    scheme_benchmarks_values_model_1.SchemeBenchmarksValues.belongsTo(scheme_benchmark_master_model_1.SchemeBenchmarksMaster, {
        foreignKey: "benchmark_id",
    });
    // SchemeBenchmarksValues and  Association
    scheme_benchmarks_values_model_1.SchemeBenchmarksValues.belongsTo(scheme_master_model_1.SchemeMaster, {
        foreignKey: "benchmark_id",
    });
    scheme_master_model_1.SchemeMaster.hasMany(scheme_benchmarks_values_model_1.SchemeBenchmarksValues, {
        foreignKey: "benchmark_id",
    });
    //SchemeCategory and SchemeMaster Association
    scheme_category_model_1.SchemeCategory.hasMany(scheme_master_model_1.SchemeMaster, {
        foreignKey: "categoryid",
    });
    scheme_master_model_1.SchemeMaster.belongsTo(scheme_category_model_1.SchemeCategory, {
        foreignKey: "categoryid",
    });
    //SchemeSubcategory and SchemeMaster Association
    scheme_subcategory_model_1.SchemeSubcategory.hasMany(scheme_master_model_1.SchemeMaster, {
        foreignKey: "subcategory_id",
    });
    scheme_master_model_1.SchemeMaster.belongsTo(scheme_subcategory_model_1.SchemeSubcategory, {
        foreignKey: "subcategory_id",
    });
    //SchemeOption and SchemeMaster Association
    scheme_option_model_1.SchemeOption.hasMany(scheme_master_model_1.SchemeMaster, {
        foreignKey: "option_id",
    });
    scheme_master_model_1.SchemeMaster.belongsTo(scheme_option_model_1.SchemeOption, {
        foreignKey: "option_id",
    });
    //SchemeMaster and SchemeSubcategoryAvg Association
    scheme_master_model_1.SchemeMaster.hasMany(scheme_subcategory_avg_model_1.SchemeSubcategoryAvg, {
        foreignKey: "scheme_subcategory_id",
    });
    scheme_subcategory_avg_model_1.SchemeSubcategoryAvg.belongsTo(scheme_master_model_1.SchemeMaster, {
        foreignKey: "scheme_subcategory_id",
    });
    //SchemeSubcategory and SchemeSubcategoryReturns Association
    scheme_subcategory_model_1.SchemeSubcategory.hasMany(scheme_subcategory_returns_model_1.SchemeSubcategoryReturns, {
        foreignKey: "scheme_subcategory_id",
    });
    scheme_subcategory_returns_model_1.SchemeSubcategoryReturns.belongsTo(scheme_subcategory_model_1.SchemeSubcategory, {
        foreignKey: "scheme_subcategory_id",
    });
    //SchemeCategory and SchemeSubcategory Association
    scheme_category_model_1.SchemeCategory.hasMany(scheme_subcategory_model_1.SchemeSubcategory, {
        foreignKey: "category_id",
    });
    scheme_subcategory_model_1.SchemeSubcategory.belongsTo(scheme_category_model_1.SchemeCategory, {
        foreignKey: "category_id",
    });
    fund_managers_master_model_1.FundManagersMaster.hasMany(scheme_fundmanagers_model_1.SchemeFundManager, {
        foreignKey: "manager_id",
    });
    scheme_fundmanagers_model_1.SchemeFundManager.belongsTo(fund_managers_master_model_1.FundManagersMaster, {
        foreignKey: "manager_id",
    });
    scheme_master_model_1.SchemeMaster.hasMany(scheme_riskratio_model_1.SchemeRiskRatio, {
        foreignKey: "ISIN",
        sourceKey: "schemeISIN",
    });
    scheme_riskratio_model_1.SchemeRiskRatio.belongsTo(scheme_master_model_1.SchemeMaster, {
        foreignKey: "ISIN",
        targetKey: "schemeISIN",
    });
    scheme_master_model_1.SchemeMaster.hasMany(scheme_performance_model_1.SchemePerformance, {
        foreignKey: "ISIN",
        sourceKey: "schemeISIN",
    });
    scheme_performance_model_1.SchemePerformance.belongsTo(scheme_master_model_1.SchemeMaster, {
        foreignKey: "ISIN",
        targetKey: "schemeISIN",
    });
    //RiskProfileAnswer and RiskProfileQuestion Association
    risk_profile_answer_model_1.RiskProfileAnswer.belongsTo(risk_profile_question_model_1.RiskProfileQuestion, {
        foreignKey: "question_id",
    });
    risk_profile_question_model_1.RiskProfileQuestion.hasMany(risk_profile_answer_model_1.RiskProfileAnswer, {
        foreignKey: "question_id",
    });
    //RiskProfileAnswer and RiskProfileQuestion Association
    risk_profile_answer_model_1.RiskProfileAnswer.belongsTo(risk_profile_question_model_1.RiskProfileQuestion, {
        foreignKey: "question_id",
    });
    risk_profile_question_model_1.RiskProfileQuestion.hasMany(risk_profile_answer_model_1.RiskProfileAnswer, {
        foreignKey: "question_id",
    });
    //UserRiskProfileDetail and RiskProfileQuestion Association
    user_risk_profile_detail_model_1.UserRiskProfileDetail.belongsTo(risk_profile_question_model_1.RiskProfileQuestion, {
        foreignKey: "queId",
    });
    risk_profile_question_model_1.RiskProfileQuestion.hasMany(user_risk_profile_detail_model_1.UserRiskProfileDetail, {
        foreignKey: "queId",
    });
    //UserRiskProfile and RiskCategory Association
    user_risk_profile_model_1.UserRiskProfile.belongsTo(risk_category_model_1.RiskCategory, {
        foreignKey: "riskProfileId",
    });
    risk_category_model_1.RiskCategory.hasMany(user_risk_profile_model_1.UserRiskProfile, {
        foreignKey: "riskProfileId",
    });
    //GoalPlanAlloc and GoalType Association
    goal_plan_alloc_model_1.GoalPlanAlloc.belongsTo(goal_type_model_1.GoalType, {
        foreignKey: "goal_id",
    });
    goal_type_model_1.GoalType.hasMany(goal_plan_alloc_model_1.GoalPlanAlloc, {
        foreignKey: "goal_id",
    });
    //GoalPlanAlloc and RiskCategory Association
    goal_plan_alloc_model_1.GoalPlanAlloc.belongsTo(risk_category_model_1.RiskCategory, {
        foreignKey: "risk_category_id",
    });
    risk_category_model_1.RiskCategory.hasMany(goal_plan_alloc_model_1.GoalPlanAlloc, {
        foreignKey: "risk_category_id",
    });
    //GoalPlanAlloc and SchemeCategory Association
    goal_plan_alloc_model_1.GoalPlanAlloc.belongsTo(scheme_category_model_1.SchemeCategory, {
        foreignKey: "scheme_cate_id",
    });
    scheme_category_model_1.SchemeCategory.hasMany(goal_plan_alloc_model_1.GoalPlanAlloc, {
        foreignKey: "scheme_cate_id",
    });
    //GoalPlanAlloc and SchemeSubcategory Association
    goal_plan_alloc_model_1.GoalPlanAlloc.belongsTo(scheme_subcategory_model_1.SchemeSubcategory, {
        foreignKey: "scheme_subcate_id",
    });
    scheme_subcategory_model_1.SchemeSubcategory.hasMany(goal_plan_alloc_model_1.GoalPlanAlloc, {
        foreignKey: "scheme_subcate_id",
    });
    //GoalPlanAlloc and SchemeMaster Association
    goal_plan_alloc_model_1.GoalPlanAlloc.belongsTo(scheme_master_model_1.SchemeMaster, {
        foreignKey: "scheme_id",
    });
    scheme_master_model_1.SchemeMaster.hasMany(goal_plan_alloc_model_1.GoalPlanAlloc, {
        foreignKey: "scheme_id",
    });
    //UserRiskProfile and Users Association
    user_risk_profile_model_1.UserRiskProfile.belongsTo(user_model_1.Users, {
        foreignKey: "userId",
    });
    user_model_1.Users.hasOne(user_risk_profile_model_1.UserRiskProfile, {
        foreignKey: "userId",
    });
    //GoalPlan and GoalType Association
    goal_plan_model_1.GoalPlan.belongsTo(goal_type_model_1.GoalType, {
        foreignKey: "goal_type_id",
    });
    goal_type_model_1.GoalType.hasMany(goal_plan_model_1.GoalPlan, {
        foreignKey: "goal_type_id",
    });
    //GoalPlanUserAlloc and GoalPlan Association
    goal_plan_user_alloc_model_1.GoalPlanUserAlloc.belongsTo(goal_plan_model_1.GoalPlan, {
        foreignKey: "goal_plan_id",
    });
    goal_plan_model_1.GoalPlan.hasMany(goal_plan_user_alloc_model_1.GoalPlanUserAlloc, {
        foreignKey: "goal_plan_id",
    });
    //GoalPlanUserAlloc and RiskCategory Association
    goal_plan_user_alloc_model_1.GoalPlanUserAlloc.belongsTo(risk_category_model_1.RiskCategory, {
        foreignKey: "risk_category_id",
    });
    risk_category_model_1.RiskCategory.hasMany(goal_plan_user_alloc_model_1.GoalPlanUserAlloc, {
        foreignKey: "risk_category_id",
    });
    //GoalPlanUserAlloc and SchemeCategory Association
    goal_plan_user_alloc_model_1.GoalPlanUserAlloc.belongsTo(scheme_category_model_1.SchemeCategory, {
        foreignKey: "scheme_cate_id",
    });
    scheme_category_model_1.SchemeCategory.hasMany(goal_plan_user_alloc_model_1.GoalPlanUserAlloc, {
        foreignKey: "scheme_cate_id",
    });
    //GoalPlanUserAlloc and SchemeSubcategory Association
    goal_plan_user_alloc_model_1.GoalPlanUserAlloc.belongsTo(scheme_subcategory_model_1.SchemeSubcategory, {
        foreignKey: "scheme_subcate_id",
    });
    scheme_subcategory_model_1.SchemeSubcategory.hasMany(goal_plan_user_alloc_model_1.GoalPlanUserAlloc, {
        foreignKey: "scheme_subcate_id",
    });
    //GoalPlanUserAlloc and SchemeMaster Association
    goal_plan_user_alloc_model_1.GoalPlanUserAlloc.belongsTo(scheme_master_model_1.SchemeMaster, {
        foreignKey: "scheme_id",
    });
    scheme_master_model_1.SchemeMaster.hasMany(goal_plan_user_alloc_model_1.GoalPlanUserAlloc, {
        foreignKey: "scheme_id",
    });
    //GoalPlanAllocationSIP and GoalPlan Association
    Goal_plan_allocation_sip_model_1.GoalPlanAllocationSIP.belongsTo(goal_plan_model_1.GoalPlan, {
        foreignKey: "goal_plan_id",
    });
    goal_plan_model_1.GoalPlan.hasOne(Goal_plan_allocation_sip_model_1.GoalPlanAllocationSIP, {
        foreignKey: "goal_plan_id",
    });
    //GoalPlanAllocationLumpsum and GoalPlan Association
    goal_plan_allocation_lumpsum_model_1.GoalPlanAllocationLumpsum.belongsTo(goal_plan_model_1.GoalPlan, {
        foreignKey: "goal_plan_id",
    });
    goal_plan_model_1.GoalPlan.hasOne(goal_plan_allocation_lumpsum_model_1.GoalPlanAllocationLumpsum, {
        foreignKey: "goal_plan_id",
    });
    //InvestorCart and SchemeMaster Association
    investor_cart_model_1.InvestorCart.belongsTo(scheme_master_model_1.SchemeMaster, {
        foreignKey: "scheme_id",
    });
    scheme_master_model_1.SchemeMaster.hasMany(investor_cart_model_1.InvestorCart, {
        foreignKey: "scheme_id",
    });
    //InvestorCart and SchemeMaster Association
    investor_cart_model_1.InvestorCart.belongsTo(scheme_master_model_1.SchemeMaster, {
        foreignKey: "to_scheme_id",
        as: "ToScheme",
    });
    scheme_master_model_1.SchemeMaster.hasMany(investor_cart_model_1.InvestorCart, {
        foreignKey: "to_scheme_id",
        as: "ToScheme",
    });
    //SchemeMarketCapAlloc and SchemeMaster Association
    scheme_marketcapalloc_model_1.SchemeMarketCapAlloc.belongsTo(scheme_master_model_1.SchemeMaster, {
        foreignKey: "scheme_id",
    });
    scheme_master_model_1.SchemeMaster.hasMany(scheme_marketcapalloc_model_1.SchemeMarketCapAlloc, {
        foreignKey: "scheme_id",
    });
    //SchemeHoldings and SchemeMaster Association
    scheme_holdings_model_1.SchemeHoldings.belongsTo(scheme_master_model_1.SchemeMaster, {
        foreignKey: "ISIN",
        targetKey: "schemeISIN",
    });
    scheme_master_model_1.SchemeMaster.hasMany(scheme_holdings_model_1.SchemeHoldings, {
        foreignKey: "ISIN",
        sourceKey: "schemeISIN",
    });
    //SchemeBenchmarksMapping and SchemeMaster Association
    scheme_benchmark_mapping_model_1.SchemeBenchmarksMapping.belongsTo(scheme_master_model_1.SchemeMaster, {
        foreignKey: "schemeISIN",
        targetKey: "schemeISIN",
    });
    scheme_master_model_1.SchemeMaster.hasMany(scheme_benchmark_mapping_model_1.SchemeBenchmarksMapping, {
        foreignKey: "schemeISIN",
        sourceKey: "schemeISIN",
    });
    //SchemeFundManager and SchemeMaster Association
    scheme_fundmanagers_model_1.SchemeFundManager.belongsTo(scheme_master_model_1.SchemeMaster, {
        foreignKey: "scheme_isin",
        targetKey: "schemeISIN",
    });
    scheme_master_model_1.SchemeMaster.hasMany(scheme_fundmanagers_model_1.SchemeFundManager, {
        foreignKey: "scheme_isin",
        sourceKey: "schemeISIN",
    });
    //SchemeHistoricalNav and SchemeMaster Association
    scheme_historical_nav_model_1.SchemeHistoricalNav.belongsTo(scheme_master_model_1.SchemeMaster, {
        foreignKey: "scheme_id",
    });
    scheme_master_model_1.SchemeMaster.hasMany(scheme_historical_nav_model_1.SchemeHistoricalNav, {
        foreignKey: "scheme_id",
    });
    //OtpDetail and Users Association
    otp_detail_model_1.OtpDetail.belongsTo(user_model_1.Users, {
        foreignKey: "userId",
    });
    user_model_1.Users.hasMany(otp_detail_model_1.OtpDetail, {
        foreignKey: "userId",
    });
    //InvestorRegistration and Users Association
    user_basic_detail_model_1.InvestorRegistration.belongsTo(user_model_1.Users, {
        foreignKey: "user_id",
    });
    user_model_1.Users.hasOne(user_basic_detail_model_1.InvestorRegistration, {
        foreignKey: "user_id",
    });
    user_basic_detail_model_1.InvestorRegistration.belongsTo(user_basic_detail_model_1.InvestorRegistration, {
        foreignKey: "group_leader_id",
        as: "GroupLeader",
    });
    user_basic_detail_model_1.InvestorRegistration.hasMany(user_basic_detail_model_1.InvestorRegistration, {
        foreignKey: "group_leader_id",
        as: "GroupMemmber",
    });
    //InvestorRegistration and declaration Association
    invester_declaration_model_1.InvestorDeclaration.belongsTo(user_basic_detail_model_1.InvestorRegistration, {
        foreignKey: "investor_id",
    });
    user_basic_detail_model_1.InvestorRegistration.hasOne(invester_declaration_model_1.InvestorDeclaration, {
        foreignKey: "investor_id",
    });
    //InvestorRegistration and declaration Association
    bank_account_detail_model_1.BankAccountDetail.belongsTo(user_basic_detail_model_1.InvestorRegistration, {
        foreignKey: "investor_id",
    });
    user_basic_detail_model_1.InvestorRegistration.hasMany(bank_account_detail_model_1.BankAccountDetail, {
        foreignKey: "investor_id",
    });
    //InvestorRegistration and nominee Association
    nominee_detail_model_1.NomineeDetail.belongsTo(user_basic_detail_model_1.InvestorRegistration, {
        foreignKey: "investor_id",
    });
    user_basic_detail_model_1.InvestorRegistration.hasMany(nominee_detail_model_1.NomineeDetail, {
        foreignKey: "investor_id",
    });
    //InvestorRegistration and address Association
    address_detail_model_1.AddressDetail.belongsTo(user_basic_detail_model_1.InvestorRegistration, {
        foreignKey: "investor_id",
    });
    user_basic_detail_model_1.InvestorRegistration.hasOne(address_detail_model_1.AddressDetail, {
        foreignKey: "investor_id",
    });
    //country and address Association
    address_detail_model_1.AddressDetail.belongsTo(country_master_model_1.CountryMaster, {
        foreignKey: "country_id",
    });
    country_master_model_1.CountryMaster.hasMany(address_detail_model_1.AddressDetail, {
        foreignKey: "country_id",
    });
    address_detail_model_1.AddressDetail.belongsTo(country_master_model_1.CountryMaster, {
        foreignKey: "corr_country_id",
        as: "CorrCountry",
    });
    country_master_model_1.CountryMaster.hasMany(address_detail_model_1.AddressDetail, {
        foreignKey: "corr_country_id",
        as: "CorrCountry",
    });
    //state and address Association
    address_detail_model_1.AddressDetail.belongsTo(state_master_model_1.StateMaster, {
        foreignKey: "state_id",
    });
    state_master_model_1.StateMaster.hasMany(address_detail_model_1.AddressDetail, {
        foreignKey: "state_id",
    });
    address_detail_model_1.AddressDetail.belongsTo(state_master_model_1.StateMaster, {
        foreignKey: "corr_state_id",
        as: "CorrState",
    });
    state_master_model_1.StateMaster.hasMany(address_detail_model_1.AddressDetail, {
        foreignKey: "corr_state_id",
        as: "CorrState",
    });
    address_detail_model_1.AddressDetail.belongsTo(address_type_model_1.AddressType, {
        foreignKey: "address_type",
    });
    address_type_model_1.AddressType.hasMany(address_detail_model_1.AddressDetail, {
        foreignKey: "address_type",
    });
    address_detail_model_1.AddressDetail.belongsTo(address_type_model_1.AddressType, {
        foreignKey: "corr_address_type",
        as: "CorrAddressType",
    });
    address_type_model_1.AddressType.hasMany(address_detail_model_1.AddressDetail, {
        foreignKey: "corr_address_type",
        as: "CorrAddressType",
    });
    //InvestorRegistration and personal docs Association
    personal_documents_model_1.PersonalDocuments.belongsTo(user_basic_detail_model_1.InvestorRegistration, {
        foreignKey: "investor_id",
    });
    user_basic_detail_model_1.InvestorRegistration.hasOne(personal_documents_model_1.PersonalDocuments, {
        foreignKey: "investor_id",
    });
    //InvestorRegistration and gender Association
    user_basic_detail_model_1.InvestorRegistration.belongsTo(gender_model_1.Gender, {
        foreignKey: "gender",
    });
    gender_model_1.Gender.hasMany(user_basic_detail_model_1.InvestorRegistration, {
        foreignKey: "gender",
    });
    user_basic_detail_model_1.InvestorRegistration.belongsTo(marital_status_model_1.MaritalStatus, {
        foreignKey: "gender",
    });
    marital_status_model_1.MaritalStatus.hasMany(user_basic_detail_model_1.InvestorRegistration, {
        foreignKey: "gender",
    });
    invester_declaration_model_1.InvestorDeclaration.belongsTo(occupation_model_1.OccupationMaster, {
        foreignKey: "occupation",
    });
    occupation_model_1.OccupationMaster.hasMany(invester_declaration_model_1.InvestorDeclaration, {
        foreignKey: "occupation",
    });
    invester_declaration_model_1.InvestorDeclaration.belongsTo(country_master_model_1.CountryMaster, {
        foreignKey: "COB",
        as: "ContryOfBirth",
    });
    country_master_model_1.CountryMaster.hasMany(invester_declaration_model_1.InvestorDeclaration, {
        foreignKey: "COB",
        as: "ContryOfBirth",
    });
    invester_declaration_model_1.InvestorDeclaration.belongsTo(country_master_model_1.CountryMaster, {
        foreignKey: "citizenship_country",
        as: "CitizenshipCountry",
    });
    country_master_model_1.CountryMaster.hasMany(invester_declaration_model_1.InvestorDeclaration, {
        foreignKey: "citizenship_country",
        as: "CitizenshipCountry",
    });
    invester_declaration_model_1.InvestorDeclaration.belongsTo(incomeSource_model_1.IncomeSource, {
        foreignKey: "income_source_id",
    });
    incomeSource_model_1.IncomeSource.hasMany(invester_declaration_model_1.InvestorDeclaration, {
        foreignKey: "income_source_id",
    });
    invester_declaration_model_1.InvestorDeclaration.belongsTo(annual_income_master_model_1.AnnuaIincomeMaster, {
        foreignKey: "salary_slab_id",
    });
    annual_income_master_model_1.AnnuaIincomeMaster.hasMany(invester_declaration_model_1.InvestorDeclaration, {
        foreignKey: "salary_slab_id",
    });
    invester_declaration_model_1.InvestorDeclaration.belongsTo(state_master_model_1.StateMaster, {
        foreignKey: "foreign_state",
    });
    state_master_model_1.StateMaster.hasMany(invester_declaration_model_1.InvestorDeclaration, {
        foreignKey: "foreign_state",
    });
    nominee_detail_model_1.NomineeDetail.belongsTo(nominee_relationship_type_model_1.NominineeRelationshipType, {
        foreignKey: "relation",
    });
    nominee_relationship_type_model_1.NominineeRelationshipType.hasMany(nominee_detail_model_1.NomineeDetail, {
        foreignKey: "relation",
    });
    nominee_detail_model_1.NomineeDetail.belongsTo(nominee_guardian_relationship_model_1.NomineeGuardianRelationship, {
        foreignKey: "guardian_relationship",
    });
    nominee_guardian_relationship_model_1.NomineeGuardianRelationship.hasMany(nominee_detail_model_1.NomineeDetail, {
        foreignKey: "guardian_relationship",
    });
    nominee_detail_model_1.NomineeDetail.belongsTo(country_master_model_1.CountryMaster, {
        foreignKey: "country",
    });
    country_master_model_1.CountryMaster.hasMany(nominee_detail_model_1.NomineeDetail, {
        foreignKey: "country",
    });
    nominee_detail_model_1.NomineeDetail.belongsTo(state_master_model_1.StateMaster, {
        foreignKey: "state",
    });
    state_master_model_1.StateMaster.hasMany(nominee_detail_model_1.NomineeDetail, {
        foreignKey: "state",
    });
    //WithoutKYCFundExplore and SchemeMaster Association
    wo_kyc_fund_explore_model_1.WithoutKYCFundExplore.belongsTo(scheme_master_model_1.SchemeMaster, {
        foreignKey: "scheme_id",
    });
    scheme_master_model_1.SchemeMaster.hasMany(wo_kyc_fund_explore_model_1.WithoutKYCFundExplore, {
        foreignKey: "scheme_id",
    });
    bank_account_detail_model_1.BankAccountDetail.belongsTo(bank_proof_model_1.BankProof, {
        foreignKey: "bank_proof",
    });
    bank_proof_model_1.BankProof.hasMany(bank_account_detail_model_1.BankAccountDetail, {
        foreignKey: "bank_proof",
    });
    bank_account_detail_model_1.BankAccountDetail.belongsTo(bank_master_model_1.BankMaster, {
        foreignKey: "bank_id",
    });
    bank_master_model_1.BankMaster.hasMany(bank_account_detail_model_1.BankAccountDetail, {
        foreignKey: "bank_id",
    });
    nominee_detail_model_1.NomineeDetail.belongsTo(nominee_identity_model_1.NomineeIdentity, {
        foreignKey: "identity_type",
    });
    nominee_identity_model_1.NomineeIdentity.hasMany(nominee_detail_model_1.NomineeDetail, {
        foreignKey: "identity_type",
    });
    mandate_model_1.Mandate.belongsTo(user_basic_detail_model_1.InvestorRegistration, {
        foreignKey: "user_id",
    });
    investor_account_holding_model_1.InvestorAccountHolding.belongsTo(user_basic_detail_model_1.InvestorRegistration, {
        foreignKey: "investor_id",
    });
    user_basic_detail_model_1.InvestorRegistration.hasMany(investor_account_holding_model_1.InvestorAccountHolding, {
        foreignKey: "investor_id",
    });
    investor_account_holding_model_1.InvestorAccountHolding.belongsTo(user_basic_detail_model_1.InvestorRegistration, {
        foreignKey: "first_investor_id",
        as: "FirstAppUser",
    });
    user_basic_detail_model_1.InvestorRegistration.hasMany(investor_account_holding_model_1.InvestorAccountHolding, {
        foreignKey: "first_investor_id",
        as: "FirstAppUser",
    });
    investor_account_holding_model_1.InvestorAccountHolding.belongsTo(user_basic_detail_model_1.InvestorRegistration, {
        foreignKey: "second_investor_id",
        as: "SecondAppUser",
    });
    user_basic_detail_model_1.InvestorRegistration.hasMany(investor_account_holding_model_1.InvestorAccountHolding, {
        foreignKey: "second_investor_id",
        as: "SecondAppUser",
    });
    investor_account_holding_model_1.InvestorAccountHolding.belongsTo(user_basic_detail_model_1.InvestorRegistration, {
        foreignKey: "third_investor_id",
        as: "ThirdAppUser",
    });
    user_basic_detail_model_1.InvestorRegistration.hasMany(investor_account_holding_model_1.InvestorAccountHolding, {
        foreignKey: "third_investor_id",
        as: "ThirdAppUser",
    });
    investor_portfolio_model_1.InvestorPortfolio.belongsTo(user_basic_detail_model_1.InvestorRegistration, {
        foreignKey: "investor_id",
    });
    user_basic_detail_model_1.InvestorRegistration.hasMany(investor_portfolio_model_1.InvestorPortfolio, {
        foreignKey: "investor_id",
    });
    application_activity_logs_model_1.ApplicationActivityLogs.belongsTo(user_model_1.Users, {
        foreignKey: "userId",
    });
    user_model_1.Users.hasMany(application_activity_logs_model_1.ApplicationActivityLogs, {
        foreignKey: "userId",
    });
    // RM-partner Mapping relation
    rm_partner_model_1.RmPartnerMapping.belongsTo(rm_registration_model_1.RMRegistration, {
        foreignKey: "rm_id",
    });
    rm_registration_model_1.RMRegistration.hasMany(rm_partner_model_1.RmPartnerMapping, {
        foreignKey: "rm_id",
    });
    rm_partner_model_1.RmPartnerMapping.belongsTo(partner_model_1.UserRegistration, {
        foreignKey: "partner_id",
    });
    partner_model_1.UserRegistration.hasMany(rm_partner_model_1.RmPartnerMapping, {
        foreignKey: "partner_id",
    });
    //partner-investor Mapping relation
    investor_partner_model_1.PartnerInvestorMapping.belongsTo(partner_model_1.UserRegistration, {
        foreignKey: "partner_id",
    });
    partner_model_1.UserRegistration.hasMany(investor_partner_model_1.PartnerInvestorMapping, {
        foreignKey: "partner_id",
    });
    investor_partner_model_1.PartnerInvestorMapping.belongsTo(user_basic_detail_model_1.InvestorRegistration, {
        foreignKey: "investor_id",
    });
    user_basic_detail_model_1.InvestorRegistration.hasMany(investor_partner_model_1.PartnerInvestorMapping, {
        foreignKey: "investor_id",
    });
    //rm-investor Mapping relation
    investor_rm_model_1.RmInvestorMapping.belongsTo(rm_registration_model_1.RMRegistration, {
        foreignKey: "rm_id",
    });
    rm_registration_model_1.RMRegistration.hasMany(investor_rm_model_1.RmInvestorMapping, {
        foreignKey: "rm_id",
    });
    investor_rm_model_1.RmInvestorMapping.belongsTo(user_basic_detail_model_1.InvestorRegistration, {
        foreignKey: "investor_id",
    });
    user_basic_detail_model_1.InvestorRegistration.hasMany(investor_rm_model_1.RmInvestorMapping, {
        foreignKey: "investor_id",
    });
    //InvestorRegistration and TaxStatus Association
    user_basic_detail_model_1.InvestorRegistration.belongsTo(tax_status_model_1.TaxStatus, {
        foreignKey: "tax_status",
    });
    tax_status_model_1.TaxStatus.hasMany(user_basic_detail_model_1.InvestorRegistration, {
        foreignKey: "tax_status",
    });
    //InvestorRegistration and UserRegistration Association
    user_basic_detail_model_1.InvestorRegistration.belongsTo(partner_model_1.UserRegistration, {
        foreignKey: "partner_id",
    });
    partner_model_1.UserRegistration.hasMany(user_basic_detail_model_1.InvestorRegistration, {
        foreignKey: "partner_id",
    });
    //InvestorRegistration and RMRegistration Association
    user_basic_detail_model_1.InvestorRegistration.belongsTo(rm_registration_model_1.RMRegistration, {
        foreignKey: "rm_id",
    });
    rm_registration_model_1.RMRegistration.hasMany(user_basic_detail_model_1.InvestorRegistration, {
        foreignKey: "rm_id",
    });
    //UserRegistration and RMRegistration Association
    partner_model_1.UserRegistration.belongsTo(rm_registration_model_1.RMRegistration, {
        foreignKey: "rm_id",
    });
    rm_registration_model_1.RMRegistration.hasMany(partner_model_1.UserRegistration, {
        foreignKey: "rm_id",
    });
    user_basic_detail_model_1.InvestorRegistration.hasMany(investor_account_holding_model_1.InvestorAccountHolding, {
        foreignKey: 'first_investor_id',
        as: 'InvestorAccountHolding',
    });
    return {
        Role: role_model_1.Role,
        Users: user_model_1.Users,
        Menu: menu_model_1.Menu,
        UserType: usertype_model_1.UserType,
        UserMapping: user_mapping_model_1.UserMapping,
        ActivityLogs: activitylogs_model_1.ActivityLogs,
        SchemeBenchmarksMapping: scheme_benchmark_mapping_model_1.SchemeBenchmarksMapping,
        SchemeBenchmarksMaster: scheme_benchmark_master_model_1.SchemeBenchmarksMaster,
        SchemeBenchmarksValues: scheme_benchmarks_values_model_1.SchemeBenchmarksValues,
        SchemeCapitalInflow: scheme_capital_inflow_model_1.SchemeCapitalInflow,
        SchemeCategory: scheme_category_model_1.SchemeCategory,
        SchemeFileMaster: scheme_file_master_model_1.SchemeFileMaster,
        SchemeFundManagers: scheme_fund_managers_model_1.SchemeFundManagers,
        SchemeFundManagerHistory: scheme_fundmanager_history_model_1.SchemeFundManagerHistory,
        SchemeFundManager: scheme_fundmanagers_model_1.SchemeFundManager,
        SchemeHistoricalAllocation: scheme_historical_allocation_model_1.SchemeHistoricalAllocation,
        SchemeHistoricalNav: scheme_historical_nav_model_1.SchemeHistoricalNav,
        SchemeHoldings: scheme_holdings_model_1.SchemeHoldings,
        SchemeMarketCapAlloc: scheme_marketcapalloc_model_1.SchemeMarketCapAlloc,
        SchemeMaster: scheme_master_model_1.SchemeMaster,
        SchemeOption: scheme_option_model_1.SchemeOption,
        SchemeOverallRank: scheme_overallrank_model_1.SchemeOverallRank,
        SchemePerformance: scheme_performance_model_1.SchemePerformance,
        SchemeRiskRatio: scheme_riskratio_model_1.SchemeRiskRatio,
        SchemeSubcategoryAvg: scheme_subcategory_avg_model_1.SchemeSubcategoryAvg,
        SchemeSubcategoryReturns: scheme_subcategory_returns_model_1.SchemeSubcategoryReturns,
        SchemeSubcategory: scheme_subcategory_model_1.SchemeSubcategory,
        MfuAccessToken: mfu_model_1.MfuAccessToken,
        AMCMaster: amc_master_model_1.AMCMaster,
        FundManagersMaster: fund_managers_master_model_1.FundManagersMaster,
        GoalType: goal_type_model_1.GoalType,
        RiskCategory: risk_category_model_1.RiskCategory,
        RiskProfileQuestion: risk_profile_question_model_1.RiskProfileQuestion,
        RiskProfileAnswer: risk_profile_answer_model_1.RiskProfileAnswer,
        UserRiskProfile: user_risk_profile_model_1.UserRiskProfile,
        UserRiskProfileDetail: user_risk_profile_detail_model_1.UserRiskProfileDetail,
        GoalPlanAlloc: goal_plan_alloc_model_1.GoalPlanAlloc,
        SubCategoryErr: sub_category_err_model_1.SubCategoryErr,
        GoalPlan: goal_plan_model_1.GoalPlan,
        GoalPlanAllocationSIP: Goal_plan_allocation_sip_model_1.GoalPlanAllocationSIP,
        GoalPlanAllocationLumpsum: goal_plan_allocation_lumpsum_model_1.GoalPlanAllocationLumpsum,
        GoalPlanUserAlloc: goal_plan_user_alloc_model_1.GoalPlanUserAlloc,
        MfuFundScheme: mfu_model_1.MfuFundScheme,
        InvestorCart: investor_cart_model_1.InvestorCart,
        InvestorRegistration: user_basic_detail_model_1.InvestorRegistration,
        ExternalAccountDetail: external_account_detail_model_1.ExternalAccountDetail,
        OtpDetail: otp_detail_model_1.OtpDetail,
        CountryMaster: country_master_model_1.CountryMaster,
        StateMaster: state_master_model_1.StateMaster,
        AddressType: address_type_model_1.AddressType,
        AddressDetail: address_detail_model_1.AddressDetail,
        Gender: gender_model_1.Gender,
        MaritalStatus: marital_status_model_1.MaritalStatus,
        MobileRelation: mobile_relation_model_1.MobileRelation,
        RelationshipPrimaryHolder: relationship_primary_holder_model_1.RelationshipPrimaryHolder,
        RelationshipProof: relationship_proof_model_1.RelationshipProof,
        TaxStatus: tax_status_model_1.TaxStatus,
        InvestorDeclaration: invester_declaration_model_1.InvestorDeclaration,
        BankAccountDetail: bank_account_detail_model_1.BankAccountDetail,
        BankMaster: bank_master_model_1.BankMaster,
        NomineeDetail: nominee_detail_model_1.NomineeDetail,
        ReferenceNumber: mfu_model_1.ReferenceNumber,
        OtpLog: otplog_model_1.OtpLog,
        PartnerAdhaarReqDtl: partner_adhaar_req_model_1.PartnerAdhaarReqDtl,
        PartnerAdhaarResDtl: partner_adhaar_resp_model_1.PartnerAdhaarResDtl,
        PartnerAadhaarOtpReqDtl: partner_adhaar_otp_req_model_1.PartnerAadhaarOtpReqDtl,
        PartnerAadhaarOtpResDtl: partner_adhaar_otp_resp_model_1.PartnerAadhaarOtpResDtl,
        AadhaarVerification: partner_adhaar_detail_model_1.AadhaarVerification,
        PersonalDocuments: personal_documents_model_1.PersonalDocuments,
        KYCPincode: kyc_pincode_model_1.KYCPincode,
        AdminFundExploreFilter: admin_fund_filter_model_1.AdminFundExploreFilter,
        UserRegistration: partner_model_1.UserRegistration,
        OccupationMaster: occupation_model_1.OccupationMaster,
        IncomeSource: incomeSource_model_1.IncomeSource,
        AnnuaIincomeMaster: annual_income_master_model_1.AnnuaIincomeMaster,
        TestingMfuCanMaster: testing_mfu_can_master_1.TestingMfuCanMaster,
        WithoutKYCFundExplore: wo_kyc_fund_explore_model_1.WithoutKYCFundExplore,
        NomineeIdentity: nominee_identity_model_1.NomineeIdentity,
        CanRegisterResponse: can_register_response_dtl_1.CanRegisterResponse,
        Mandate: mandate_model_1.Mandate,
        InvestorAccountHolding: investor_account_holding_model_1.InvestorAccountHolding,
        InvestorPortfolio: investor_portfolio_model_1.InvestorPortfolio,
        ApplicationActivityLogs: application_activity_logs_model_1.ApplicationActivityLogs,
        MfuTransaction: mfu_transaction_model_1.MfuTransaction,
        MfuTransactionAuditLog: mfu_transaction_model_1.MfuTransactionAuditLog,
        RmPartnerMapping: rm_partner_model_1.RmPartnerMapping,
        PartnerInvestorMapping: investor_partner_model_1.PartnerInvestorMapping,
        RmInvestorMapping: investor_rm_model_1.RmInvestorMapping,
        ARNMaster: arn_model_1.ARNMaster,
        NFOSchemeMaster: nfo_scheme_master_model_1.NFOSchemeMaster
    };
}

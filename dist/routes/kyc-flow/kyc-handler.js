"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findCountry = exports.findState = exports.findAddressType = exports.getUserDataForNomineeForm = exports.getAllBank = exports.getAllIdentityTypes = exports.getAllNomineeGuardianRelationshipTypes = exports.getAllRelationshipTypes = exports.getAllBankProof = exports.CheckPinCodeData = exports.getKYCPincodeList = exports.updatePersonalByInvestorDetails = exports.createPersonalDetails = exports.getPersonalDetails = exports.updateNomineesDetails = exports.deleteNomineesDetails = exports.createNomineesDetails = exports.getNomineeDetails = exports.destroyBankAcccountDetails = exports.updateBankDetails = exports.createBankDetails = exports.getBankDetails = exports.updateInvestorDeclaration = exports.createInvestorDeclaration = exports.getInvestorDeclaration = exports.getAllTaxStatus = exports.getAllRelationshipProof = exports.getAllRelationshipPrimaryHolder = exports.getAllMobileRelation = exports.getAllMaritalStatus = exports.getAllGender = exports.updateAddressDetail = exports.createAddressDetail = exports.updateInvestorRegistration = exports.getUserSummary = exports.findUserDataById = exports.addEmailInOtpDetail = exports.updateOtpDetail = exports.updateEmailInOtpDetail = exports.findMobileInOtpDetail = exports.findOtpDetail = exports.addUserInvestorData = exports.findUserDataByNotUserId = exports.findUserDataByPanNoUserId = exports.findUserBasicMainDetailByUserID = exports.getAddressDetail = exports.findInvestorRegistrationByPanNo = void 0;
const sequelize_1 = require("sequelize");
const init_control_db_1 = require("../../db/core/init-control-db");
const findInvestorRegistrationByPanNo = (pan_no) => {
    return init_control_db_1.InvestorRegistration.findOne({
        where: {
            pan_no: pan_no
        }
    });
};
exports.findInvestorRegistrationByPanNo = findInvestorRegistrationByPanNo;
const getAddressDetail = (investor_id) => {
    return init_control_db_1.AddressDetail.findOne({
        where: { investor_id: investor_id },
    });
};
exports.getAddressDetail = getAddressDetail;
const findUserBasicMainDetailByUserID = (user_id, t) => {
    if (t) {
        return init_control_db_1.InvestorRegistration.findOne({
            where: {
                user_id: user_id, group_leader_id: 0
            },
            transaction: t
        });
    }
    else {
        return init_control_db_1.InvestorRegistration.findOne({
            where: {
                user_id: user_id, group_leader_id: 0
            }
        });
    }
};
exports.findUserBasicMainDetailByUserID = findUserBasicMainDetailByUserID;
const findUserDataByPanNoUserId = (body) => {
    return init_control_db_1.InvestorRegistration.findOne({
        where: {
            user_id: body.user_id,
            pan_no: body.pan_no
        }
    });
};
exports.findUserDataByPanNoUserId = findUserDataByPanNoUserId;
const findUserDataByNotUserId = (body) => {
    return init_control_db_1.InvestorRegistration.findOne({
        where: { user_id: { [sequelize_1.Op.not]: body.user_id }, pan_no: body.pan_no }
    });
};
exports.findUserDataByNotUserId = findUserDataByNotUserId;
const addUserInvestorData = (body, t) => {
    return init_control_db_1.InvestorRegistration.create(body, { transaction: t });
};
exports.addUserInvestorData = addUserInvestorData;
const findOtpDetail = (value) => {
    console.log(value, 'value');
    return init_control_db_1.OtpDetail.findOne({
        where: {
            [sequelize_1.Op.or]: [
                { email: value.email },
                { mobile: value.mobile },
            ],
        },
    });
};
exports.findOtpDetail = findOtpDetail;
const findMobileInOtpDetail = (mobile) => {
    return init_control_db_1.OtpDetail.findOne({
        where: { mobile: mobile },
    });
};
exports.findMobileInOtpDetail = findMobileInOtpDetail;
const updateEmailInOtpDetail = (otpbody, email) => {
    return init_control_db_1.OtpDetail.update(otpbody, {
        where: {
            email: email,
        },
    });
};
exports.updateEmailInOtpDetail = updateEmailInOtpDetail;
const updateOtpDetail = (otpbody, value) => {
    return init_control_db_1.OtpDetail.update(otpbody, {
        where: {
            [sequelize_1.Op.or]: [
                { email: value.email },
                { mobile: value.mobile },
            ],
        },
    });
};
exports.updateOtpDetail = updateOtpDetail;
const addEmailInOtpDetail = (otpbody) => {
    return init_control_db_1.OtpDetail.create(otpbody);
};
exports.addEmailInOtpDetail = addEmailInOtpDetail;
const findUserDataById = (id) => {
    return init_control_db_1.InvestorRegistration.findOne({
        where: { id: id }
    });
};
exports.findUserDataById = findUserDataById;
const getUserSummary = async (investor_id) => {
    return init_control_db_1.InvestorRegistration.findOne({
        where: { id: investor_id },
        include: [
            {
                model: init_control_db_1.AddressDetail, include: [
                    { model: init_control_db_1.CountryMaster },
                    { model: init_control_db_1.StateMaster },
                    { model: init_control_db_1.AddressType },
                    { model: init_control_db_1.CountryMaster, as: "CorrCountry" },
                    { model: init_control_db_1.StateMaster, as: "CorrState" },
                    { model: init_control_db_1.AddressType, as: "CorrAddressType" }
                ]
            },
            { model: init_control_db_1.Gender },
            { model: init_control_db_1.MaritalStatus },
            {
                model: init_control_db_1.InvestorDeclaration,
                include: [
                    { model: init_control_db_1.OccupationMaster },
                    { model: init_control_db_1.CountryMaster, as: "ContryOfBirth" },
                    { model: init_control_db_1.CountryMaster, as: "CitizenshipCountry" },
                    { model: init_control_db_1.IncomeSource },
                    { model: init_control_db_1.AnnuaIincomeMaster },
                    { model: init_control_db_1.StateMaster }
                ]
            },
            {
                model: init_control_db_1.BankAccountDetail,
                include: [{
                        model: init_control_db_1.BankProof
                    }, {
                        model: init_control_db_1.BankMaster
                    }]
            },
            {
                model: init_control_db_1.NomineeDetail,
                include: [
                    {
                        model: init_control_db_1.NominineeRelationshipType
                    },
                    {
                        model: init_control_db_1.NomineeGuardianRelationship,
                    },
                    {
                        model: init_control_db_1.CountryMaster
                    },
                    {
                        model: init_control_db_1.StateMaster
                    },
                    {
                        model: init_control_db_1.NomineeIdentity
                    }
                ]
            },
            {
                model: init_control_db_1.PersonalDocuments
            }
        ]
    });
};
exports.getUserSummary = getUserSummary;
const updateInvestorRegistration = (body, id, t) => {
    if (t) {
        return init_control_db_1.InvestorRegistration.update(body, {
            where: { id: id },
            returning: true,
            transaction: t
        });
    }
    else {
        return init_control_db_1.InvestorRegistration.update(body, {
            where: { id: id },
            returning: true
        });
    }
};
exports.updateInvestorRegistration = updateInvestorRegistration;
const createAddressDetail = (body) => {
    return init_control_db_1.AddressDetail.create(body);
};
exports.createAddressDetail = createAddressDetail;
const updateAddressDetail = (body, id) => {
    return init_control_db_1.AddressDetail.update(body, {
        where: { investor_id: id },
        returning: true
    });
};
exports.updateAddressDetail = updateAddressDetail;
const getAllGender = () => {
    return init_control_db_1.Gender.findAll();
};
exports.getAllGender = getAllGender;
const getAllMaritalStatus = () => {
    return init_control_db_1.MaritalStatus.findAll();
};
exports.getAllMaritalStatus = getAllMaritalStatus;
const getAllMobileRelation = () => {
    return init_control_db_1.MobileRelation.findAll();
};
exports.getAllMobileRelation = getAllMobileRelation;
const getAllRelationshipPrimaryHolder = () => {
    return init_control_db_1.RelationshipPrimaryHolder.findAll();
};
exports.getAllRelationshipPrimaryHolder = getAllRelationshipPrimaryHolder;
const getAllRelationshipProof = () => {
    return init_control_db_1.RelationshipProof.findAll();
};
exports.getAllRelationshipProof = getAllRelationshipProof;
const getAllTaxStatus = () => {
    return init_control_db_1.TaxStatus.findAll();
};
exports.getAllTaxStatus = getAllTaxStatus;
//declaration
const getInvestorDeclaration = (investor_id) => {
    return init_control_db_1.InvestorDeclaration.findOne({
        where: { investor_id: investor_id },
    });
};
exports.getInvestorDeclaration = getInvestorDeclaration;
const createInvestorDeclaration = (body) => {
    return init_control_db_1.InvestorDeclaration.create({ ...body });
};
exports.createInvestorDeclaration = createInvestorDeclaration;
const updateInvestorDeclaration = (body, id) => {
    return init_control_db_1.InvestorDeclaration.update({ ...body }, { where: { investor_id: id } });
};
exports.updateInvestorDeclaration = updateInvestorDeclaration;
//bank details
const getBankDetails = (investor_id) => {
    return init_control_db_1.BankAccountDetail.findAll({
        where: { investor_id: investor_id },
    });
};
exports.getBankDetails = getBankDetails;
const createBankDetails = (body) => {
    return init_control_db_1.BankAccountDetail.bulkCreate(body);
};
exports.createBankDetails = createBankDetails;
const updateBankDetails = (body, id) => {
    return init_control_db_1.BankAccountDetail.update({ ...body }, { where: { id } });
};
exports.updateBankDetails = updateBankDetails;
const destroyBankAcccountDetails = (id) => {
    return init_control_db_1.BankAccountDetail.destroy({ where: { investor_id: id } });
};
exports.destroyBankAcccountDetails = destroyBankAcccountDetails;
//nominees
const getNomineeDetails = (investor_id) => {
    return init_control_db_1.NomineeDetail.findAll({
        where: { investor_id: investor_id },
    });
};
exports.getNomineeDetails = getNomineeDetails;
const createNomineesDetails = (body) => {
    return init_control_db_1.NomineeDetail.bulkCreate(body);
};
exports.createNomineesDetails = createNomineesDetails;
const deleteNomineesDetails = (id) => {
    return init_control_db_1.NomineeDetail.destroy({ where: { investor_id: id } });
};
exports.deleteNomineesDetails = deleteNomineesDetails;
const updateNomineesDetails = (body, id) => {
    return init_control_db_1.NomineeDetail.update({ ...body }, { where: { id } });
};
exports.updateNomineesDetails = updateNomineesDetails;
//personal verification
const getPersonalDetails = (investor_id) => {
    return init_control_db_1.PersonalDocuments.findOne({
        where: { investor_id: investor_id },
    });
};
exports.getPersonalDetails = getPersonalDetails;
const createPersonalDetails = (body) => {
    return init_control_db_1.PersonalDocuments.create(body);
};
exports.createPersonalDetails = createPersonalDetails;
const updatePersonalByInvestorDetails = (body, id) => {
    return init_control_db_1.PersonalDocuments.update(body, {
        where: { investor_id: id },
        returning: true
    });
};
exports.updatePersonalByInvestorDetails = updatePersonalByInvestorDetails;
const getKYCPincodeList = () => {
    return init_control_db_1.KYCPincode.findAll();
};
exports.getKYCPincodeList = getKYCPincodeList;
const CheckPinCodeData = (body) => {
    return init_control_db_1.KYCPincode.findOne({
        where: {
            pincode: body.pincode,
        }
    });
};
exports.CheckPinCodeData = CheckPinCodeData;
const getAllBankProof = () => {
    return init_control_db_1.BankProof.findAll();
};
exports.getAllBankProof = getAllBankProof;
const getAllRelationshipTypes = () => {
    return init_control_db_1.NominineeRelationshipType.findAll();
};
exports.getAllRelationshipTypes = getAllRelationshipTypes;
const getAllNomineeGuardianRelationshipTypes = () => {
    return init_control_db_1.NomineeGuardianRelationship.findAll();
};
exports.getAllNomineeGuardianRelationshipTypes = getAllNomineeGuardianRelationshipTypes;
const getAllIdentityTypes = () => {
    return init_control_db_1.NomineeIdentity.findAll();
};
exports.getAllIdentityTypes = getAllIdentityTypes;
const getAllBank = () => {
    return init_control_db_1.BankMaster.findAll();
};
exports.getAllBank = getAllBank;
const getUserDataForNomineeForm = async (investor_id) => {
    const userData = await init_control_db_1.InvestorRegistration.findOne({
        where: { id: investor_id },
        include: [
            { model: init_control_db_1.AddressDetail, include: [{ model: init_control_db_1.CountryMaster }, { model: init_control_db_1.StateMaster }, { model: init_control_db_1.AddressType }] },
            { model: init_control_db_1.Gender },
            { model: init_control_db_1.MaritalStatus },
            {
                model: init_control_db_1.InvestorDeclaration,
                include: [
                    { model: init_control_db_1.OccupationMaster },
                    { model: init_control_db_1.CountryMaster, as: "ContryOfBirth" },
                    { model: init_control_db_1.CountryMaster, as: "CitizenshipCountry" },
                ]
            }
        ]
    });
    return userData;
};
exports.getUserDataForNomineeForm = getUserDataForNomineeForm;
const findAddressType = (id) => {
    return init_control_db_1.AddressType.findOne({
        where: {
            id: id
        }
    });
};
exports.findAddressType = findAddressType;
const findState = (id) => {
    return init_control_db_1.StateMaster.findOne({
        where: {
            id: id
        }
    });
};
exports.findState = findState;
const findCountry = (id) => {
    return init_control_db_1.CountryMaster.findOne({
        where: {
            id: id
        }
    });
};
exports.findCountry = findCountry;

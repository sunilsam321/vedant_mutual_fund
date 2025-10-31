import { Op, Transaction } from "sequelize";
import { AddressType, AddressDetail, BankAccountDetail, BankProof, CountryMaster, Gender, InvestorDeclaration, KYCPincode, MaritalStatus, MobileRelation, NomineeDetail, NomineeGuardianRelationship, OtpDetail, PersonalDocuments, RelationshipPrimaryHolder, RelationshipProof, NominineeRelationshipType, StateMaster, TaxStatus, InvestorRegistration, OccupationMaster, IncomeSource, AnnuaIincomeMaster, NomineeIdentity, BankMaster } from "../../db/core/init-control-db";


export const findInvestorRegistrationByPanNo = (pan_no: any) => {
    return InvestorRegistration.findOne({
        where: {
            pan_no: pan_no
        }
    })
}


export const getAddressDetail = (investor_id: number) => {
    return AddressDetail.findOne({
        where: { investor_id: investor_id },
    });
}


export const findUserBasicMainDetailByUserID = (user_id: any, t?: Transaction) => {
    if (t) {
        return InvestorRegistration.findOne({
            where: {
                user_id: user_id, group_leader_id: 0
            },
            transaction: t
        })
    } else {
        return InvestorRegistration.findOne({
            where: {
                user_id: user_id, group_leader_id: 0
            }
        })
    }

}

export const findUserDataByPanNoUserId = (body: any) => {
    return InvestorRegistration.findOne({
        where: {
            user_id: body.user_id,
            pan_no: body.pan_no
        }
    })
}

export const findUserDataByNotUserId = (body: any) => {
    return InvestorRegistration.findOne({
        where: { user_id: { [Op.not]: body.user_id }, pan_no: body.pan_no }
    })
}

export const addUserInvestorData = (body: any, t: any) => {
    return InvestorRegistration.create(body, { transaction: t });
}

export const findOtpDetail = (value: any) => {
    console.log(value, 'value')
    return OtpDetail.findOne({
        where: {
            [Op.or]: [
                { email: value.email },
                { mobile: value.mobile },
            ],
        },
    })
}
export const findMobileInOtpDetail = (mobile: any) => {
    return OtpDetail.findOne({
        where: { mobile: mobile },
    })
}

export const updateEmailInOtpDetail = (otpbody: any, email: any) => {
    return OtpDetail.update(otpbody, {
        where: {
            email: email,
        },
    })
}

export const updateOtpDetail = (otpbody: any, value: any) => {
    return OtpDetail.update(otpbody, {
        where: {
            [Op.or]: [
                { email: value.email },
                { mobile: value.mobile },
            ],
        },
    })
}

export const addEmailInOtpDetail = (otpbody: any) => {
    return OtpDetail.create(otpbody);
}

export const findUserDataById = (id: any) => {
    return InvestorRegistration.findOne({
        where: { id: id }
    })
}


export const getUserSummary = async (investor_id: any) => {
    return InvestorRegistration.findOne({
        where: { id: investor_id },
        include: [
            {
                model: AddressDetail, include: [
                    { model: CountryMaster },
                    { model: StateMaster },
                    { model: AddressType },
                    { model: CountryMaster, as: "CorrCountry" },
                    { model: StateMaster, as: "CorrState" },
                    { model: AddressType, as: "CorrAddressType" }
                ]
            },
            { model: Gender },
            { model: MaritalStatus },
            {
                model: InvestorDeclaration,
                include: [
                    { model: OccupationMaster },
                    { model: CountryMaster, as: "ContryOfBirth" },
                    { model: CountryMaster, as: "CitizenshipCountry" },
                    { model: IncomeSource },
                    { model: AnnuaIincomeMaster },
                    { model: StateMaster }
                ]
            },
            {
                model: BankAccountDetail,
                include: [{
                    model: BankProof
                }, {
                    model: BankMaster
                }]
            },
            {
                model: NomineeDetail,
                include: [
                    {
                        model: NominineeRelationshipType
                    },
                    {
                        model: NomineeGuardianRelationship,
                    },
                    {
                        model: CountryMaster
                    },
                    {
                        model: StateMaster
                    },
                    {
                        model: NomineeIdentity
                    }
                ]
            },
            {
                model: PersonalDocuments
            }

        ]
    });
}


export const updateInvestorRegistration = (body: any, id: any, t?: Transaction) => {
    if (t) {
        return InvestorRegistration.update(body, {
            where: { id: id },
            returning: true,
            transaction: t
        })
    } else {
        return InvestorRegistration.update(body, {
            where: { id: id },
            returning: true
        })
    }

}

export const createAddressDetail = (body: any) => {
    return AddressDetail.create(body);
}

export const updateAddressDetail = (body: any, id: any) => {
    return AddressDetail.update(body, {
        where: { investor_id: id },
        returning: true
    })
}

export const getAllGender = () => {
    return Gender.findAll()
}

export const getAllMaritalStatus = () => {
    return MaritalStatus.findAll()
}

export const getAllMobileRelation = () => {
    return MobileRelation.findAll()
}
export const getAllRelationshipPrimaryHolder = () => {
    return RelationshipPrimaryHolder.findAll()
}
export const getAllRelationshipProof = () => {
    return RelationshipProof.findAll()
}
export const getAllTaxStatus = () => {
    return TaxStatus.findAll()
}

//declaration

export const getInvestorDeclaration = (investor_id: number) => {
    return InvestorDeclaration.findOne({
        where: { investor_id: investor_id },
    });
}

export const createInvestorDeclaration = (body: any) => {
    return InvestorDeclaration.create({ ...body });
}
export const updateInvestorDeclaration = (body: any, id: number) => {
    return InvestorDeclaration.update({ ...body }, { where: { investor_id: id } }
    );
}

//bank details

export const getBankDetails = (investor_id: number) => {
    return BankAccountDetail.findAll({
        where: { investor_id: investor_id },
    });
}

export const createBankDetails = (body: any) => {
    return BankAccountDetail.bulkCreate(body);
}
export const updateBankDetails = (body: any, id: number) => {
    return BankAccountDetail.update({ ...body }, { where: { id } }
    );
}
export const destroyBankAcccountDetails = (id: number) => {
    return BankAccountDetail.destroy({ where: { investor_id: id } }
    );
}


//nominees

export const getNomineeDetails = (investor_id: number) => {
    return NomineeDetail.findAll({
        where: { investor_id: investor_id },
    });
}

export const createNomineesDetails = (body: any) => {
    return NomineeDetail.bulkCreate(body);
}

export const deleteNomineesDetails = (id: any) => {
    return NomineeDetail.destroy({ where: { investor_id: id } });
}

export const updateNomineesDetails = (body: any, id: number) => {
    return NomineeDetail.update({ ...body }, { where: { id } }
    );
}


//personal verification

export const getPersonalDetails = (investor_id: number) => {
    return PersonalDocuments.findOne({
        where: { investor_id: investor_id },
    });
}

export const createPersonalDetails = (body: any) => {
    return PersonalDocuments.create(body);
}

export const updatePersonalByInvestorDetails = (body: any, id: number) => {
    return PersonalDocuments.update(body, {
        where: { investor_id: id },
        returning: true
    })
}


export const getKYCPincodeList = () => {
    return KYCPincode.findAll();
}

export const CheckPinCodeData = (body: any) => {
    return KYCPincode.findOne({
        where: {
            pincode: body.pincode,
        }
    })
}

export const getAllBankProof = () => {
    return BankProof.findAll()
}

export const getAllRelationshipTypes = () => {
    return NominineeRelationshipType.findAll()
}

export const getAllNomineeGuardianRelationshipTypes = () => {
    return NomineeGuardianRelationship.findAll()
}

export const getAllIdentityTypes = () => {
    return NomineeIdentity.findAll()
}
export const getAllBank = () => {
    return BankMaster.findAll()
}

export const getUserDataForNomineeForm = async (investor_id: number) => {
    const userData = await InvestorRegistration.findOne({
        where: { id: investor_id },
        include: [
            { model: AddressDetail, include: [{ model: CountryMaster }, { model: StateMaster }, { model: AddressType }] },
            { model: Gender },
            { model: MaritalStatus },
            {
                model: InvestorDeclaration,
                include: [
                    { model: OccupationMaster },
                    { model: CountryMaster, as: "ContryOfBirth" },
                    { model: CountryMaster, as: "CitizenshipCountry" },

                ]
            }

        ]
    });
    return userData;
}

export const findAddressType = (id: any) => {
    return AddressType.findOne({
        where: {
            id: id
        }
    })
}
export const findState = (id: any) => {
    return StateMaster.findOne({
        where: {
            id: id
        }
    })
}
export const findCountry = (id: any) => {
    return CountryMaster.findOne({
        where: {
            id: id
        }
    })
}
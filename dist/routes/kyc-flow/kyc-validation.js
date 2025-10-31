"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.nominee_update = exports.bank_update = exports.bank_updateSignZy = exports.declaration_validation = exports.address_updatePOA = exports.address_updateSignZy = exports.kyc_personal_updatePOI = exports.kyc_personal_updateSignZy = exports.kyc_personal = exports.v_pan = void 0;
const zod_1 = require("zod");
const zod_messages_1 = require("../../validations/zod-messages");
exports.v_pan = zod_1.z.object({
    pan_no: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    taxStatus: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
});
exports.kyc_personal = zod_1.z.object({
    investor_id: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    request_type: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
});
exports.kyc_personal_updateSignZy = zod_1.z.object({
    investor_id: zod_1.z.number({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    request_type: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    userToken: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    synzyuserId: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    pan_no: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
});
exports.kyc_personal_updatePOI = zod_1.z.object({
    investor_id: zod_1.z.number({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    request_type: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    father_title: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    father_relation: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    user_id: zod_1.z.number({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    taxStatus: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    gender: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    poiConsent: zod_1.z.boolean({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    marital_status: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    member_type: zod_1.z.number({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    mothers_name: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
});
exports.address_updateSignZy = zod_1.z.object({
    userToken: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    synzyuserId: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    request_type: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    investor_id: zod_1.z.number({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
});
exports.address_updatePOA = zod_1.z.object({
    request_type: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    investor_id: zod_1.z.number({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    POAConsent: zod_1.z.boolean({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    kycStatus: zod_1.z.boolean({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    address_type: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    dob: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    doc_holder_name: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    doc_no: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    address_front_doc: zod_1.z.string().optional().nullable(),
    address_back_doc: zod_1.z.string().optional().nullable(),
    userToken: zod_1.z.string().optional().nullable(),
    synzyuserId: zod_1.z.string().optional().nullable(),
    address1: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    district: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    pincode: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    city: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    state_id: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    country_id: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    corr_doc_no: zod_1.z.string().optional().nullable(),
    corr_aadhaar_back_doc: zod_1.z.string().optional().nullable(),
    corr_aadhaar_front_doc: zod_1.z.string().optional().nullable(),
    corr_address1: zod_1.z.string().optional().nullable(),
    corr_address2: zod_1.z.string().optional().nullable(),
    corr_address_type: zod_1.z.string().optional().nullable(),
    corr_city: zod_1.z.string().optional().nullable(),
    corr_country_id: zod_1.z.string().optional().nullable(),
    corr_district: zod_1.z.string().optional().nullable(),
    corr_pincode: zod_1.z.string().optional().nullable(),
    corr_state_id: zod_1.z.string().optional().nullable(),
    same_as_permanent: zod_1.z.boolean().optional().nullable(),
});
exports.declaration_validation = zod_1.z.object({
    investor_id: zod_1.z.number({
        required_error: "investor_id is required",
    }),
    kycStatus: zod_1.z.boolean({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    is_indian_citizen: zod_1.z.string({
        required_error: "is_indian_citizen is required",
    }),
    signZy_user_Token: zod_1.z.string().optional().nullable(),
    signZy_user_id: zod_1.z.string().optional().nullable(),
    is_politically_exposed: zod_1.z.string({
        required_error: "is_politically_exposed is required",
    }),
    is_indian_taxpayer: zod_1.z.string({
        required_error: "is_indian_taxpayer is required",
    }),
    is_related_to_pep: zod_1.z.string({
        required_error: "is_related_to_pep is required",
    }),
    occupation: zod_1.z.string({
        required_error: "occupation is required",
    }),
    income_source_id: zod_1.z.number({
        required_error: "income_source_id is required",
    }),
    salary_slab_id: zod_1.z.number({
        required_error: "salary_slab_id is required",
    }),
    COB: zod_1.z.string().optional().nullable(),
    POB: zod_1.z.string({
        required_error: "Place of birth is required",
    }),
    citizenship_country: zod_1.z.string().optional().nullable(),
    foreign_address: zod_1.z.string().optional().nullable(),
    foreign_pincode: zod_1.z.string().optional().nullable(),
    foreign_city: zod_1.z.string().optional().nullable(),
    foreign_district: zod_1.z.string().optional().nullable(),
    foreign_state: zod_1.z.string().optional().nullable(),
    foreign_country: zod_1.z.string().optional().nullable(),
    createdAt: zod_1.z.date().optional(),
    updatedAt: zod_1.z.date().optional(),
});
exports.bank_updateSignZy = zod_1.z.object({
    userToken: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    synzyuserId: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    request_type: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    investor_id: zod_1.z.number({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
});
exports.bank_update = zod_1.z.object({
    request_type: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    investor_id: zod_1.z.number({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    userToken: zod_1.z.string().optional().nullable(),
    synzyuserId: zod_1.z.string().optional().nullable(),
    kycStatus: zod_1.z.boolean({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    bankAccounts: zod_1.z.array(zod_1.z.object({
        cancelled_cheque: zod_1.z.string({
            required_error: zod_messages_1.messages.required,
            invalid_type_error: zod_messages_1.messages.type,
        }),
        account_no: zod_1.z.string({
            required_error: zod_messages_1.messages.required,
            invalid_type_error: zod_messages_1.messages.type,
        }),
        account_type: zod_1.z.number({
            required_error: zod_messages_1.messages.required,
            invalid_type_error: zod_messages_1.messages.type,
        }),
        ifsc: zod_1.z.string({
            required_error: zod_messages_1.messages.required,
            invalid_type_error: zod_messages_1.messages.type,
        }),
        bank_id: zod_1.z.string({
            required_error: zod_messages_1.messages.required,
            invalid_type_error: zod_messages_1.messages.type,
        }),
        micr: zod_1.z.string({
            required_error: zod_messages_1.messages.required,
            invalid_type_error: zod_messages_1.messages.type,
        }),
        branch: zod_1.z.string({
            required_error: zod_messages_1.messages.required,
            invalid_type_error: zod_messages_1.messages.type,
        }),
        bank_proof: zod_1.z.number({
            required_error: zod_messages_1.messages.required,
            invalid_type_error: zod_messages_1.messages.type,
        })
    })).min(1, "At least one bank account is required")
});
exports.nominee_update = zod_1.z.object({
    investor_id: zod_1.z.number({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    kycStatus: zod_1.z.boolean({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    userToken: zod_1.z.string().optional().nullable(),
    synzyuserId: zod_1.z.string().optional().nullable(),
    nominee_details: zod_1.z.array(zod_1.z.object({
        nominee_Type: zod_1.z.string({
            required_error: zod_messages_1.messages.required,
            invalid_type_error: zod_messages_1.messages.type,
        }),
        guardian_relationship: zod_1.z.string().optional(),
        guardian_email: zod_1.z.string().optional(),
        guardian_mobile: zod_1.z.string().optional(),
        guardian_DOB: zod_1.z.string().optional(),
        guardian_PAN: zod_1.z.string().optional(),
        guardian_name: zod_1.z.string().optional(),
        country: zod_1.z.string({
            required_error: zod_messages_1.messages.required,
            invalid_type_error: zod_messages_1.messages.type,
        }),
        pin_code: zod_1.z.string({
            required_error: zod_messages_1.messages.required,
            invalid_type_error: zod_messages_1.messages.type,
        }),
        identity_type: zod_1.z.string({
            required_error: zod_messages_1.messages.required,
            invalid_type_error: zod_messages_1.messages.type,
        }),
        identity_number: zod_1.z.string({
            required_error: zod_messages_1.messages.required,
            invalid_type_error: zod_messages_1.messages.type,
        }),
        state: zod_1.z.string({
            required_error: zod_messages_1.messages.required,
            invalid_type_error: zod_messages_1.messages.type,
        }),
        city: zod_1.z.string({
            required_error: zod_messages_1.messages.required,
            invalid_type_error: zod_messages_1.messages.type,
        }),
        address_line_2: zod_1.z.string().optional(),
        address_line_1: zod_1.z.string({
            required_error: zod_messages_1.messages.required,
            invalid_type_error: zod_messages_1.messages.type,
        }),
        email_address: zod_1.z.string().email({
            message: "Invalid email format"
        }),
        mobile_number: zod_1.z.string({
            required_error: zod_messages_1.messages.required,
            invalid_type_error: zod_messages_1.messages.type,
        }),
        percentage_allocation: zod_1.z.string({
            required_error: zod_messages_1.messages.required,
            invalid_type_error: zod_messages_1.messages.type,
        }),
        relation: zod_1.z.string({
            required_error: zod_messages_1.messages.required,
            invalid_type_error: zod_messages_1.messages.type,
        }),
        nominee_DOB: zod_1.z.string({
            required_error: zod_messages_1.messages.required,
            invalid_type_error: zod_messages_1.messages.type,
        }),
        nominee_name: zod_1.z.string({
            required_error: zod_messages_1.messages.required,
            invalid_type_error: zod_messages_1.messages.type,
        })
    })).min(1, "At least one nominee is required")
});

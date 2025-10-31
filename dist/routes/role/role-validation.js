"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.v_role = void 0;
const zod_1 = require("zod");
const zod_messages_1 = require("../../validations/zod-messages");
exports.v_role = zod_1.z
    .object({
    userTypeId: zod_1.z.number({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    roleName: zod_1.z.string({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type,
    }),
    isActive: zod_1.z.boolean({
        required_error: zod_messages_1.messages.required,
        invalid_type_error: zod_messages_1.messages.type
    }),
});

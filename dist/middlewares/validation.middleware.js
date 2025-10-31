"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validate = void 0;
const proses_response_1 = require("proses-response");
const validate = ({ body, params, query }) => (req, res, next) => {
    const errors = [];
    if (params) {
        const parsed = params.safeParse(req.params);
        if (!parsed.success) {
            errors.push({ type: "Params", errors: parsed.error });
        }
    }
    if (query) {
        const parsed = query.safeParse(req.query);
        if (!parsed.success) {
            errors.push({ type: "Query", errors: parsed.error });
        }
    }
    if (body) {
        const parsed = body.safeParse(req.body);
        if (!parsed.success) {
            errors.push({ type: "Body", errors: parsed.error });
        }
    }
    if (errors.length > 0) {
        return (0, proses_response_1.other)(res, errors);
    }
    return next();
};
exports.validate = validate;

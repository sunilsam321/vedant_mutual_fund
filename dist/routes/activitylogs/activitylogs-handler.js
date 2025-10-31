"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getActivityLogsFilterWise = void 0;
const activitylogs_model_1 = require("./activitylogs-model");
const user_model_1 = require("../user/user-model");
const { MakeQuery } = require("../../services/model-service");
//get all ActivityLogs filterwise
const getActivityLogsFilterWise = (query) => {
    const { limit, id, offset, modelOption, orderBy, attributes, forExcel } = MakeQuery({
        query: query,
        Model: activitylogs_model_1.ActivityLogs,
        orderSetting: {
            NoDefault: false,
        },
    });
    let includeOption = [
        {
            model: user_model_1.Users,
            attributes: ['id', 'email']
        }
    ];
    if (id) {
        modelOption.push({ id });
        return activitylogs_model_1.ActivityLogs.findOne({
            where: modelOption,
            include: includeOption,
            attributes: attributes,
            raw: true
        });
    }
    else if (forExcel) {
        return activitylogs_model_1.ActivityLogs.findAll({
            where: modelOption,
            include: includeOption,
            attributes,
            order: [["id", "desc"]],
            raw: true,
        });
    }
    else {
        return activitylogs_model_1.ActivityLogs.findAndCountAll({
            // where:
            attributes,
            include: includeOption,
            raw: true,
            offset,
            limit,
            logging: false,
            order: [["id", "desc"]],
        });
    }
};
exports.getActivityLogsFilterWise = getActivityLogsFilterWise;

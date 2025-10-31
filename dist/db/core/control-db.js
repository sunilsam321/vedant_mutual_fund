"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.insertLog = void 0;
const sequelize_1 = require("sequelize");
const config_1 = __importDefault(require("../../config/config"));
const environment_1 = __importDefault(require("../../environment"));
const main_seed_1 = require("../seeder-data/main-seed");
const current_user_1 = __importDefault(require("../../services/current-user"));
const activitylogs_model_1 = require("../../routes/activitylogs/activitylogs-model");
const config = config_1.default[environment_1.default];
const db = new sequelize_1.Sequelize({
    dialect: config.dialect,
    database: config.database,
    username: config.username,
    password: config.password,
    host: config.host,
    // dialectOptions: {
    //   options: {
    //     encrypt: false
    //   }
    // }
});
const authenticate = () => {
    db.authenticate()
        .then(() => {
        console.log(`Db connected`);
    })
        .catch((err) => {
        console.log(err);
    });
};
authenticate();
const syncControlledDB = () => {
    db.sync({ force: false })
        .then(async () => {
        try {
            await (0, main_seed_1.runSeeders)(db);
            //await seedMenu(db);
        }
        catch (error) {
            console.log(error);
        }
        // await seedUser(db);
        console.log(`model synced for control DB`);
    })
        .catch((err) => {
        console.log(err, "error in synccc");
    });
};
//syncControlledDB();
exports.default = db;
// insert data to activity log table
const insertLog = async (instance, options) => {
    try {
        if (instance.constructor.name == "ActivityLogs")
            return;
        // if(environment == 'development') {
        let changes = fetchChanges(instance);
        let oldData = JSON.stringify(instance?._previousDataValues);
        const { old: oldData1, current: newData } = _getData(changes);
        const user = current_user_1.default.getCurrentUser();
        if (user) {
            let auditLogObj = {
                userId: user?.id,
                oldData,
                newData,
                activityType: options?.type ? "UPDATE" : "INSERT",
                createdBy: user?.id,
                modifiedBy: user?.id
            };
            // console.log("auditLogObj", auditLogObj)
            // await ActivityLogs.create();
            await activitylogs_model_1.ActivityLogs.create(auditLogObj);
        }
    }
    catch (error) {
        console.log(error);
    }
};
exports.insertLog = insertLog;
function initHooks() {
    db.addHook("beforeBulkUpdate", (model) => {
        model.individualHooks = true;
    });
    db.addHook("beforeCreate", (model) => {
        model.individualHooks = true;
    });
    db.addHook("afterSave", (model, options) => {
        (0, exports.insertLog)(model, options);
    });
}
initHooks();
const js = (d) => JSON.stringify(d);
function _getData(model) {
    return { old: js(model.prevObj), current: js(model.newObj) };
}
//fetch prev and current change from hooks
const fetchChanges = (model) => {
    // keys that have changes
    let changes = model?._changed;
    if (!changes)
        return;
    // previous values
    let prviousValues = model._previousDataValues;
    // current values
    let currentValues = model.dataValues;
    let prevObj = {};
    let newObj = {};
    // genearte trial
    for (let keys of changes?.values()) {
        prevObj[keys] = prviousValues?.[keys];
        newObj[keys] = currentValues?.[keys];
    }
    return { prevObj, newObj };
};

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runSeeders = void 0;
const user_seed_1 = require("./user-seed");
const role_seed_1 = require("./role-seed");
const menu_seed_1 = require("./menu.seed");
const goal_type_seed_1 = require("./goal-type-seed");
const kyc_pincode_1 = require("./kyc-pincode");
const bank_proof_seed_1 = require("./bank-proof-seed");
const relationship_type_seed_1 = require("./relationship-type-seed");
const nominee_guardian_relationship_seed_1 = require("./nominee-guardian-relationship-seed");
const user_type_seed_1 = require("./user-type-seed");
const runSeeders = async (sequelize) => {
    console.log("running seeders");
    await (0, user_type_seed_1.UserTypeSeeder)();
    await (0, role_seed_1.seedRoles)(sequelize);
    await (0, user_seed_1.seedUser)(sequelize);
    await (0, menu_seed_1.seedMenu)(sequelize);
    await (0, goal_type_seed_1.seedGoalType)(sequelize);
    await (0, kyc_pincode_1.seedKYCPincode)(sequelize);
    await (0, bank_proof_seed_1.seedBankProof)(sequelize);
    await (0, relationship_type_seed_1.relationshipTypeSeeder)();
    await (0, nominee_guardian_relationship_seed_1.nomineeGuardianRelationshipSeeder)();
    // await seedCountry(sequelize, 101); // if country wise data dump pass contryid other wise pass null
    // await seedState(sequelize, 101);  // if country wise data dump pass contryid other wise pass null
    // await seedCity(sequelize, 101);  // if country wise data dump pass contryid other wise pass null
};
exports.runSeeders = runSeeders;

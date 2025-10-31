"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserTypeSeeder = void 0;
const usertype_model_1 = require("../../routes/user/usertype-model");
const UserTypeSeeder = async () => {
    try {
        const data = [
            { userType: "Supar Admin", isActive: true, init_path: null },
            { userType: "Investor", isActive: true, init_path: null },
            { userType: "RM", isActive: true, init_path: null },
            { userType: "Partner", isActive: true, init_path: null },
        ];
        await usertype_model_1.UserType.bulkCreate(data, {
            ignoreDuplicates: true
        });
        console.log("✅ User types seeded successfully");
    }
    catch (error) {
        console.error("❌ Error seeding User types:", error);
        throw error;
    }
};
exports.UserTypeSeeder = UserTypeSeeder;

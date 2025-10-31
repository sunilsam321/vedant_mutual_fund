"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BirthdayQueryBuilder = void 0;
class BirthdayQueryBuilder {
    constructor() {
    }
    getQuery() {
        return `
      SELECT DISTINCT ON (inv_name, inv_dob, mobile_no, email) *
      FROM (
        ${this.camSelect()} 
        UNION ALL 
        ${this.kfinSelect()}
      ) AS birthday_investors
      ORDER BY inv_name, inv_dob, mobile_no, email, source_table
    `;
    }
    camSelect() {
        return `
      SELECT 
        inv_name,
        inv_dob,
        mobile_no,
        email,
        'cams' AS source_table
      FROM cam_investor_details_wbr9
    `;
    }
    kfinSelect() {
        return `
      SELECT 
        invname AS inv_name,
        dob::date AS inv_dob,
        mobile AS mobile_no,
        email,
        'kfintech' AS source_table
      FROM kfintech_investor_master
    `;
    }
}
exports.BirthdayQueryBuilder = BirthdayQueryBuilder;

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MfuTransactionAuditLog = exports.MfuTransaction = void 0;
const sequelize_1 = require("sequelize");
class MfuTransaction extends sequelize_1.Model {
    static initModel(sequelize) {
        MfuTransaction.init({
            txn_id: {
                type: sequelize_1.DataTypes.UUID,
                primaryKey: true,
                defaultValue: sequelize_1.Sequelize.literal('uuid_generate_v4()'),
            },
            txn_type: {
                type: sequelize_1.DataTypes.STRING(10),
                allowNull: false,
            },
            ent_group_ref_no: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: false,
                unique: true
            },
            order_mode: {
                type: sequelize_1.DataTypes.STRING(10),
                allowNull: false,
            },
            folio_txn_flag: {
                type: sequelize_1.DataTypes.CHAR(1),
                allowNull: true,
            },
            folio_det_sec: {
                type: sequelize_1.DataTypes.JSONB,
                allowNull: true,
            },
            can: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: true,
            },
            req_prnt_ent: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: true,
            },
            ria_code: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: true,
            },
            arn_code: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: true,
            },
            sub_arn_code: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: true,
            },
            euin: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: true,
            },
            euin_declaration: {
                type: sequelize_1.DataTypes.CHAR(1),
                allowNull: true,
            },
            sub_brok_code: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: true,
            },
            branch_rm_int_code: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: true,
            },
            tot_amt: {
                type: sequelize_1.DataTypes.DECIMAL(18, 2),
                allowNull: true,
            },
            sch_list: {
                type: sequelize_1.DataTypes.JSONB,
                allowNull: true,
            },
            dp_sec_flag: {
                type: sequelize_1.DataTypes.CHAR(1),
                allowNull: true,
            },
            dp_sec: {
                type: sequelize_1.DataTypes.JSONB,
                allowNull: true,
            },
            pay_sec_flag: {
                type: sequelize_1.DataTypes.CHAR(1),
                allowNull: true,
            },
            pay_sec: {
                type: sequelize_1.DataTypes.JSONB,
                allowNull: true,
            },
            log_dtl: {
                type: sequelize_1.DataTypes.JSONB,
                allowNull: true,
            },
            createdAt: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: true,
                field: 'created_at',
            },
            updatedAt: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: true,
                field: 'updated_at',
            },
            status: {
                type: sequelize_1.DataTypes.STRING(20),
                allowNull: false,
                defaultValue: 'pending',
            },
            goal_id: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
            },
            investor_id: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
            },
            isin: {
                type: sequelize_1.DataTypes.STRING,
                allowNull: true,
            },
        }, {
            sequelize,
            tableName: 'mfu_transactions',
            timestamps: true,
            underscored: true
        });
        return MfuTransaction;
    }
}
exports.MfuTransaction = MfuTransaction;
class MfuTransactionAuditLog extends sequelize_1.Model {
    static initModel(sequelize) {
        MfuTransactionAuditLog.init({
            id: {
                type: sequelize_1.DataTypes.UUID,
                primaryKey: true,
                defaultValue: sequelize_1.Sequelize.literal('uuid_generate_v4()'),
            },
            transaction_id: {
                type: sequelize_1.DataTypes.UUID,
                allowNull: true,
                references: {
                    model: 'mfu_transactions',
                    key: 'txn_id',
                },
                onDelete: 'SET NULL',
                onUpdate: 'CASCADE',
            },
            log_timestamp: {
                type: sequelize_1.DataTypes.DATE,
                allowNull: false,
                defaultValue: sequelize_1.DataTypes.NOW,
            },
            event_type: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: false,
            },
            event_description: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: true,
            },
            old_values: {
                type: sequelize_1.DataTypes.JSONB,
                allowNull: true,
            },
            new_values: {
                type: sequelize_1.DataTypes.JSONB,
                allowNull: true,
            },
            changed_fields: {
                type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.TEXT),
                allowNull: true,
            },
            changed_by: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: true,
            },
            user_ip: {
                type: sequelize_1.DataTypes.STRING(20),
                allowNull: true,
            },
            user_agent: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: true,
            },
            session_id: {
                type: sequelize_1.DataTypes.STRING(100),
                allowNull: true,
            },
            api_endpoint: {
                type: sequelize_1.DataTypes.STRING(200),
                allowNull: true,
            },
            request_method: {
                type: sequelize_1.DataTypes.STRING(10),
                allowNull: true,
            },
            request_payload: {
                type: sequelize_1.DataTypes.JSONB,
                allowNull: true,
            },
            response_payload: {
                type: sequelize_1.DataTypes.JSONB,
                allowNull: true,
            },
            response_status_code: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
            },
            response_time_ms: {
                type: sequelize_1.DataTypes.INTEGER,
                allowNull: true,
            },
            error_code: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: true,
            },
            error_message: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: true,
            },
            stack_trace: {
                type: sequelize_1.DataTypes.TEXT,
                allowNull: true,
            },
            transaction_status: {
                type: sequelize_1.DataTypes.STRING(20),
                allowNull: true,
            },
            processing_stage: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: true,
            },
            external_ref_no: {
                type: sequelize_1.DataTypes.STRING(50),
                allowNull: true,
            },
            tags: {
                type: sequelize_1.DataTypes.ARRAY(sequelize_1.DataTypes.TEXT),
                allowNull: true,
            },
            severity: {
                type: sequelize_1.DataTypes.STRING(20),
                allowNull: true,
                defaultValue: 'INFO',
            },
            additional_data: {
                type: sequelize_1.DataTypes.JSONB,
                allowNull: true,
            },
        }, {
            sequelize,
            tableName: 'mfu_transaction_audit_log',
            timestamps: false,
        });
        return MfuTransactionAuditLog;
    }
}
exports.MfuTransactionAuditLog = MfuTransactionAuditLog;

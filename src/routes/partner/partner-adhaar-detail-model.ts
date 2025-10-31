import {
  DataTypes,
  Model,
  Optional,
  Sequelize,
  CreationOptional,
} from 'sequelize';

export interface AadhaarVerificationAttributes {
  id: number;
  aadhaarNumber: string;
  name?: string | null;
  dateOfBirth?: Date | null;
  gender?: 'Male' | 'Female' | 'Transgender' | null;
  isVerified: boolean;
  verificationMethod?: 'OTP' | 'Biometric' | 'Demographic' | 'Offline XML' | 'QR Code' | null;
  verificationStatus?: 'Pending' | 'Verified' | 'Failed' | null;
  verificationTimestamp?: Date | null;
  verificationAttempts?: number | null;
  verifiedBy?: string | null;
  verificationReferenceId?: string | null;
  requestIp?: string | null;
  userAgent?: string | null;
  xmlFilePath?: string | null;
  qrCodeData?: string | null;
  recordStatus: number;
  createdBy: number;
  createdAt?: Date;
  updatedBy?: number | null;
  updatedAt?: Date;
  mobile?: string | null;
  refId?: string | null;
  status?: string | null;
  country?: string | null;
  district?: string | null;
  house?: string | null;
  landmark?: string | null;
  pincode?: string | null;
  postOffice?: string | null;
  state?: string | null;
  street?: string | null;
  subDistrict?: string | null;
  village?: string | null;
  locality?: string | null;
  yearOfBirth?: string | null;
  mobileHash?: string | null;
  photoLink?: string | null;
  shareCode?: string | null;
  xmlFile?: string | null;
  message?: string | null;
  careOf?: string | null;
  fullAddress?: string | null;
}

type AadhaarVerificationCreationAttributes = Optional<
  AadhaarVerificationAttributes,
  'id' | 'createdAt' | 'updatedAt'
>;

export class AadhaarVerification
  extends Model<AadhaarVerificationAttributes, AadhaarVerificationCreationAttributes>
  implements AadhaarVerificationAttributes {
  declare id: CreationOptional<number>;
  declare aadhaarNumber: string;
  declare name: string | null;
  declare dateOfBirth: Date | null;
  declare gender: 'Male' | 'Female' | 'Transgender' | null;
  declare isVerified: boolean;
  declare verificationMethod: 'OTP' | 'Biometric' | 'Demographic' | 'Offline XML' | 'QR Code' | null;
  declare verificationStatus: 'Pending' | 'Verified' | 'Failed' | null;
  declare verificationTimestamp: Date | null;
  declare verificationAttempts: number | null;
  declare verifiedBy: string | null;
  declare verificationReferenceId: string | null;
  declare requestIp: string | null;
  declare userAgent: string | null;
  declare xmlFilePath: string | null;
  declare qrCodeData: string | null;
  declare recordStatus: number;
  declare createdBy: number;
  declare createdAt: CreationOptional<Date>;
  declare updatedBy: number | null;
  declare updatedAt: CreationOptional<Date>;
  declare mobile: string | null;
  declare refId: string | null;
  declare status: string | null;
  declare country: string | null;
  declare district: string | null;
  declare house: string | null;
  declare landmark: string | null;
  declare pincode: string | null;
  declare postOffice: string | null;
  declare state: string | null;
  declare street: string | null;
  declare subDistrict: string | null;
  declare village: string | null;
  declare locality: string | null;
  declare yearOfBirth: string | null;
  declare mobileHash: string | null;
  declare photoLink: string | null;
  declare shareCode: string | null;
  declare xmlFile: string | null;
declare message: string | null;
declare careOf: string | null;
declare fullAddress: string | null;

  static initModel(sequelize: Sequelize): typeof AadhaarVerification {
    AadhaarVerification.init({
      id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        primaryKey: true,
      },
      aadhaarNumber: {
        type: DataTypes.CHAR(12),
        allowNull: false,
        unique: true,
        field: 'aadhaar_number',
      },
      name: DataTypes.STRING(100),
      dateOfBirth: {
        type: DataTypes.DATEONLY,
        field: 'date_of_birth',
      },
      gender: {
        type: DataTypes.ENUM('Male', 'Female', 'Transgender'),
        allowNull: true,
      },
      isVerified: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
        field: 'is_verified',
      },
      verificationMethod: {
        type: DataTypes.ENUM('OTP', 'Biometric', 'Demographic', 'Offline XML', 'QR Code'),
        allowNull: true,
        defaultValue: 'OTP',
        field: 'verification_method',
      },
      verificationStatus: {
        type: DataTypes.ENUM('Pending', 'Verified', 'Failed'),
        allowNull: true,
        defaultValue: 'Pending',
        field: 'verification_status',
      },
      verificationTimestamp: {
        type: DataTypes.DATE,
        field: 'verification_timestamp',
      },
      verificationAttempts: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
        field: 'verification_attempts',
      },
      verifiedBy: {
        type: DataTypes.STRING(100),
        field: 'verified_by',
      },
      verificationReferenceId: {
        type: DataTypes.STRING(255),
        field: 'verification_reference_id',
      },
      requestIp: {
        type: DataTypes.STRING(45),
        field: 'request_ip',
      },
      userAgent: {
        type: DataTypes.TEXT,
        field: 'user_agent',
      },
      xmlFilePath: {
        type: DataTypes.STRING(255),
        field: 'xml_file_path',
      },
      qrCodeData: {
        type: DataTypes.TEXT,
        field: 'qr_code_data',
      },
      recordStatus: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'record_status',
      },
      createdBy: {
        type: DataTypes.INTEGER,
        allowNull: false,
        field: 'created_by',
      },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
        field: 'created_at',
      },
      updatedBy: {
        type: DataTypes.INTEGER,
        field: 'updated_by',
      },
      updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
        field: 'updated_at',
      },

      // Additional address & other fields
      mobile: {
        type: DataTypes.STRING(20),
        allowNull: true,
      },
      refId: {
        type: DataTypes.STRING(50),
        allowNull: true,
        field: 'ref_id',
      },
      status: {
        type: DataTypes.STRING(50),
        allowNull: true,
      },
      country: DataTypes.STRING(50),
      district: DataTypes.STRING(50),
      house: DataTypes.STRING(100),
      landmark: DataTypes.STRING(100),
      pincode: DataTypes.STRING(10),
      postOffice: {
        type: DataTypes.STRING(50),
        field: 'post_office',
      },
      state: DataTypes.STRING(50),
      street: DataTypes.STRING(100),
      subDistrict: {
        type: DataTypes.STRING(50),
        field: 'sub_district',
      },
      village: DataTypes.STRING(50),
      locality: DataTypes.STRING(100),
      yearOfBirth: {
        type: DataTypes.STRING(10),
        field: 'year_of_birth',
      },
      mobileHash: {
        type: DataTypes.STRING(100),
        field: 'mobile_hash',
      },
      photoLink: {
        type: DataTypes.STRING(200),
        field: 'photo_link',
      },
      shareCode: {
        type: DataTypes.STRING(50),
        field: 'share_code',
      },
      xmlFile: {
        type: DataTypes.TEXT,
        field: 'xml_file',
      },
      message: {
        type: DataTypes.STRING,
        field: 'message',
      },
      careOf: {
        type: DataTypes.STRING,
        field: 'care_of',
      },
      fullAddress: {
        type: DataTypes.TEXT,
        field: 'full_address',
      },
    }, {
      sequelize,
      tableName: 'partner_aadhaar_verifications',
      timestamps: false,
    });

    return AadhaarVerification;
  }
}

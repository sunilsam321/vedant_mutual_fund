"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Photo = exports.Video = exports.Signature = exports.CancelCheque = exports.UploderFrontAddress = exports.RelationshipProof = exports.PANUploder = exports.ImageUploder = exports.AssetsExcelImport = exports.blogImage = exports.excelUpload = void 0;
const fs_1 = __importDefault(require("fs"));
const config_1 = __importDefault(require("../config/config"));
const environment_1 = __importDefault(require("../environment"));
const config = config_1.default[environment_1.default];
const multer = require("multer");
const express = require('express');
const excelFiles = "excelFiles";
const blog = 'blog';
const panImage = 'panDoc';
const AddressImage = 'addressDoc';
const Cheque = 'chequeDoc';
const sign = 'signature';
const video = 'video';
const photo = 'photo';
const RelationshipProofImage = "RelationshipProofImage";
const assetsExcelImport = "assetsExcelImport";
const app = express();
const removeInitSlash = (str) => {
    return str.substring(1);
};
const getFileStorage = (path) => {
    return multer.diskStorage({
        destination: function (req, file, cb) {
            // const uploadPath = `/${config.development.publicPath}/${path}`;
            // cb(null, process.cwd() + uploadPath);
            const uploadPath = `/${config.publicPath}/${path}`;
            if (!fs_1.default.existsSync(`.${uploadPath}`)) {
                fs_1.default.mkdirSync(`.${uploadPath}`);
            }
            cb(null, process.cwd() + uploadPath);
        },
        filename: function (req, file, cb) {
            var d = new Date();
            cb(null, `${Date.now()}-${file.originalname}`);
        },
    });
};
const getFileStorage2 = () => {
    return multer.diskStorage({
        destination: function (req, file, cb) {
            // const uploadPath = `/${config.development.publicPath}/${path}`;
            // cb(null, process.cwd() + uploadPath);
            const uploadPath = `/${config.publicPath}/${req.body.folder}`;
            if (!fs_1.default.existsSync(`.${uploadPath}`)) {
                fs_1.default.mkdirSync(`.${uploadPath}`);
            }
            cb(null, process.cwd() + uploadPath);
        },
        filename: function (req, file, cb) {
            // console.log(file,"<<<<<<<<<<<<<<<<<<<<<<");
            var d = new Date();
            cb(null, `${Date.now()}-${file.originalname}`);
        },
    });
};
const excelFilter = function (req, file, cb) {
    // accept image only
    if (!file.originalname.match(/\.(xlsx|xls)$/)) {
        return cb(new Error("Only excel files are allowed!"), false);
    }
    cb(null, true);
};
const imageFilter = function (req, file, cb) {
    // accept image only
    if (!file.originalname.match(/\.(jpg|jpeg|png|JPG|JPEG|PNG|webp)$/)) {
        return cb(new Error("Only image files are allowed!"), false);
    }
    cb(null, true);
};
const VideoFilter = function (req, file, cb) {
    // accept image only
    if (!file.originalname.match(/\.(mp4|avi|mov|mkv|webm)$/i)) {
        return cb(new Error("Only image files are allowed!"), false);
    }
    cb(null, true);
};
exports.excelUpload = multer({
    storage: getFileStorage(excelFiles),
    fileFilter: excelFilter,
});
exports.blogImage = multer({
    storage: getFileStorage(blog),
    fileFilter: imageFilter,
});
exports.AssetsExcelImport = multer({
    storage: getFileStorage(assetsExcelImport),
    fileFilter: excelFilter,
});
exports.ImageUploder = multer({
    storage: getFileStorage2(),
    fileFilter: imageFilter,
});
exports.PANUploder = multer({
    storage: getFileStorage(panImage),
    fileFilter: imageFilter,
});
exports.RelationshipProof = multer({
    storage: getFileStorage(RelationshipProofImage),
    fileFilter: imageFilter,
});
exports.UploderFrontAddress = multer({
    storage: getFileStorage(AddressImage),
    fileFilter: imageFilter,
});
exports.CancelCheque = multer({
    storage: getFileStorage(Cheque),
    fileFilter: imageFilter,
});
exports.Signature = multer({
    storage: getFileStorage(sign),
    fileFilter: imageFilter,
});
exports.Video = multer({
    storage: getFileStorage(video),
    fileFilter: VideoFilter,
});
exports.Photo = multer({
    storage: getFileStorage(photo),
    fileFilter: imageFilter,
});

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.convertXmlToJson = exports.convertJsonToXml = void 0;
const { Builder, Parser } = require('xml2js');
const convertJsonToXml = async (jsonData) => {
    const builder = new Builder({ headless: true });
    const xml = builder.buildObject(jsonData);
    return `${xml}`;
};
exports.convertJsonToXml = convertJsonToXml;
const convertXmlToJson = async (xmlData, options = {}) => {
    try {
        const defaultOptions = {
            explicitArray: false,
            normalizeTags: false,
            explicitRoot: true,
            mergeAttrs: true
        };
        const parserOptions = { ...defaultOptions, ...options };
        const parser = new Parser(parserOptions);
        return await parser.parseStringPromise(xmlData);
    }
    catch (error) {
        console.error('Error converting XML to JSON:', error);
        throw error;
    }
};
exports.convertXmlToJson = convertXmlToJson;

"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateExcel = exports.printPDF = void 0;
// import fs from "fs";
const promises_1 = __importDefault(require("fs/promises"));
const handlebars_1 = __importDefault(require("handlebars"));
const playwright_1 = require("playwright");
const path_1 = __importDefault(require("path"));
const XLSX = __importStar(require("xlsx"));
const fs_1 = __importDefault(require("fs"));
const printPDF = async (pdfArgs) => {
    try {
        // 1. Read template HTML file
        const htmlTemplate = await promises_1.default.readFile(pdfArgs.template, 'utf-8');
        // 2. Compile Handlebars HTML with dynamic data
        const compiledHTML = handlebars_1.default.compile(htmlTemplate)({ data: pdfArgs.data });
        // 3. Launch browser
        const browser = await playwright_1.chromium.launch();
        const page = await browser.newPage();
        // 4. Load HTML content
        await page.setContent(compiledHTML, { waitUntil: 'domcontentloaded' });
        // 5. Generate PDF with header/footer
        const pdfBuffer = await page.pdf({
            format: 'A4',
            printBackground: true,
            displayHeaderFooter: true,
            headerTemplate: '<div style="font-size:10px;text-align:center;width:100%;">Fund Explore</div>',
            footerTemplate: `
        <div style="font-size:10px;text-align:center;width:100%;">
          Page <span class="pageNumber"></span> of <span class="totalPages"></span>
        </div>`,
            margin: {
                top: '60px',
                bottom: '60px',
                left: '25px',
                right: '25px'
            },
        });
        await browser.close();
        // ✅ Ensure upload folder exists
        const dirPath = pdfArgs.uploadRoute || '.';
        await promises_1.default.mkdir(dirPath, { recursive: true });
        // 6. Save the file to disk
        const fullPath = path_1.default.join(pdfArgs.uploadRoute || '.', pdfArgs.fileName);
        await promises_1.default.writeFile(fullPath, pdfBuffer);
        return pdfArgs.fileName;
    }
    catch (err) {
        console.error('PDF generation failed:', err);
        throw err;
    }
};
exports.printPDF = printPDF;
// export const printPDF = async (pdfArgs: pdfargs) => {
//   return new Promise(async (resolve, reject) => {
//     let options: any = {
//       format: "A4",
//       orientation: "portrait",
//       border: {
//         top: "25px", // default is 0, units: mm, cm, in, px
//         right: "25px",
//         bottom: "25px",
//         left: "25px",
//       },
//       paginationOffset: 1, // Override the initial pagination number
//       header: {
//         height: "0mm",
//         contents: "",
//       },
//       footer: {
//         height: "10mm",
//         contents: {
//           // first: 'Cover page',
//           // 2: 'Second page', // Any page number is working. 1-based index
//           // default: '<span style="color: #444;">{{page}}</span>/<span>{{pages}}</span>', // fallback value
//           default:
//             '<div class="gradient"></div><div class="paging"><span style="color: #444;">{{page}}</span>/<span>{{pages}}</span></div>', // fallback value
//           // last: 'Last Page'
//         },
//       },
//     };
//     await fs.readFile(
//       pdfArgs.template,
//       {
//         encoding: "utf-8",
//       },
//       async (err, html) => {
//         if (err) {
//           reject(err);
//         } else {
//           let compiledHTML = await handleBars.compile(html)({
//             data: pdfArgs.data,
//           });
//           pdf
//             .create(compiledHTML, options)
//             .toFile(`${pdfArgs.uploadRoute}/${pdfArgs.fileName}`, (err) => {
//               if (err) {
//                 reject(err);
//               }
//               resolve(pdfArgs.fileName);
//             });
//         }
//       }
//     );
//   });
// };
const generateExcel = async (req, res, uploadRoute, fileName) => {
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet([]);
    XLSX.utils.sheet_add_aoa(ws, req.body.Heading);
    XLSX.utils.sheet_add_json(ws, req.body.data, { origin: "A2", skipHeader: true });
    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
    const buffer = XLSX.write(wb, { bookType: "xlsx", type: "buffer" });
    const dirPath = uploadRoute || '.';
    await promises_1.default.mkdir(dirPath, { recursive: true });
    // const fileName = `Funds.xlsx`;
    // const filePath = path.join(__dirname, "../exports", fileName);
    const filePath = path_1.default.join(uploadRoute || '.', fileName);
    fs_1.default.writeFileSync(filePath, buffer);
    return fileName; // now it returns a path string!
};
exports.generateExcel = generateExcel;

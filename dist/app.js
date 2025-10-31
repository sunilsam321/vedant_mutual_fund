"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const compression_1 = __importDefault(require("compression"));
const route_index_1 = __importDefault(require("./routes/route-index"));
const errorHandler_middleware_1 = __importDefault(require("./middlewares/errorHandler.middleware"));
const current_user_1 = __importDefault(require("./services/current-user"));
const swagger_ui_express_1 = __importDefault(require("swagger-ui-express"));
const swagger_1 = __importDefault(require("./swagger"));
const body_parser_1 = __importDefault(require("body-parser"));
//not used
const init_proses_1 = require("./config/init-proses");
// import loadService from "./services/load-service";
// import errorHandler from "./middlewares/errorHandler.middleware"
const app = (0, express_1.default)();
const fs = require("fs");
const config_1 = __importDefault(require("./config/config"));
const environment_1 = __importDefault(require("./environment"));
const cronejob_service_1 = require("./services/cronejob.service");
const config = config_1.default[environment_1.default];
app.use(body_parser_1.default.json({ limit: '50mb' }));
app
    .use("/api-docs/", swagger_ui_express_1.default.serve, swagger_ui_express_1.default.setup(swagger_1.default, {
    swaggerOptions: {
        docExpansions: "none",
        persistAuthorization: true
    }
}))
    .use((0, cors_1.default)())
    .use("/static", express_1.default.static(config.publicPath))
    .use((0, helmet_1.default)())
    .use((0, compression_1.default)())
    .use(express_1.default.json())
    .use(express_1.default.urlencoded({ limit: "50mb", extended: true }))
    .use(helmet_1.default.frameguard({
    action: "deny",
}));
cronejob_service_1.Cronjob.startAll();
//global error handler
app.use(errorHandler_middleware_1.default);
app.post('*', (req, res, next) => {
    req.query = hydrateUser(req.query);
    next();
});
app.put('*', (req, res, next) => {
    req.query = hydrateUser(req.query);
    next();
});
//init proses configs
(0, init_proses_1.initProsesConfig)();
route_index_1.default(app);
app.use("/", (req, res) => {
    res.status(404).send("Route Not Found");
});
exports.default = app;
function hydrateUser(query) {
    if (!query.userData) {
        return query;
    }
    current_user_1.default.hydrate(JSON.parse(query.userData));
    delete query.userData;
    return query;
}

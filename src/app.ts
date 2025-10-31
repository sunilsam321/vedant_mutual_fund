import express, { Application, Request } from "express";
import cors from "cors";
import helmet from "helmet";
import compression from "compression";
import routes from "./routes/route-index";
import errorHandler from "./middlewares/errorHandler.middleware";
import currentUser from "./services/current-user";
import swaggerUi from "swagger-ui-express";
import swaggerDocs from "./swagger";
import bodyParser from 'body-parser';





//not used
import { initProsesConfig } from "./config/init-proses";
// import loadService from "./services/load-service";
// import errorHandler from "./middlewares/errorHandler.middleware"
const app: Application = express();
const fs = require("fs");
import configs from "./config/config";
import environment from "./environment";
import { Cronjob } from "./services/cronejob.service";
const config = (configs as { [key: string]: any })[environment];




app.use(bodyParser.json({ limit: '50mb' }));

app
  .use("/api-docs/", swaggerUi.serve, swaggerUi.setup(swaggerDocs, {
    swaggerOptions: {
      docExpansions: "none",
      persistAuthorization: true
    }
  }))
  .use(cors())
  .use("/static", express.static(config.publicPath))
  .use(helmet())
  .use(compression())
  .use(express.json())
  .use(express.urlencoded({ limit: "50mb", extended: true }))
  .use(
    helmet.frameguard({
      action: "deny",
    })
  );
  Cronjob.startAll();


//global error handler
app.use(errorHandler);




app.post('*', (req, res, next) => {
  req.query = hydrateUser(req.query)
  next();
});

app.put('*', (req, res, next) => {
  req.query = hydrateUser(req.query)
  next();
});

//init proses configs
initProsesConfig();
(routes as any)(app);

app.use("/", (req, res) => {
  res.status(404).send("Route Not Found");
});
export default app;


function hydrateUser(query: any) {
  if (!query.userData) {
    return query;
  }

  currentUser.hydrate(JSON.parse(query.userData));
  delete query.userData;
  return query
}
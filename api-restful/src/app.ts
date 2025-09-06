// ENV
import "dotenv/config";

import express from "express";
import config from "config";

const app = express();

// JSON middleware
app.use(express.json());

// DB
import db from "../config/db.js";

// Routes
import router from "./router.js";

// Logger
import Logger from "../config/logger.js";

// Middlewares
import morganMiddleware from "./middleware/morganMiddleware.js";
app.use(morganMiddleware);
app.use("/api/", router);

// App port
const port = config.get<number>("port");

app.listen(port, async () => {
  await db();

  Logger.info(`Aplicação rodando na porta: ${port}`);
});

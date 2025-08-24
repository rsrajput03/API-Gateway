import express from "express";
import sequelize from "./config/sequelize.config";
import ServerConfig from "./config/server.config";
import logger from "./config/logger.config";
import cors from "cors";
import errorMiddleware from "./middlewares/error.middleware";

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.use("/api", routes);
app.use(errorMiddleware);

// 🚀 Start Server
async function startServer() {
  try {
    await sequelize.authenticate();
    logger.info(`Database connection established successfully.`);
    app.listen(ServerConfig.PORT, () => {
      logger.info(`Successfully started the server on port ${ServerConfig.PORT}`);
    });
  } catch (error) {
    logger.error("Unable Start Server: ", error);
  }
}

startServer();

import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";

import { logger } from "./middlewares/logger.middleware";
import { notFound } from "./middlewares/notFound.middleware";
import { errorMiddleware } from "./middlewares/error.middleware";
import accountRouter from "./routes/bankAccount.routes"

import router from "./routes";
import authRouter from "./routes/auth.routes";
import swaggerSpec from "./config/swagger";

const app = express();

// Global middleware
app.use(logger);
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// API routes
app.use("/api/v1", router);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1", accountRouter)

app.use(notFound);
app.use(errorMiddleware);


export default app;

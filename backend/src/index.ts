import express, { Express, Request, Response } from "express";
import cors from "cors";
import dotenv from "dotenv";
import { setupRoutes } from "./routes";
import { errorHandler } from "./middleware/errorHandler";
import { logger } from "./utils/logger";

dotenv.config();

const app: Express = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get("/health", (req: Request, res: Response) => {
  res.json({ status: "TBO TravelAgent API is running" });
});

// Setup API routes
setupRoutes(app);

// Error handling middleware
app.use(errorHandler);

app.listen(PORT, () => {
  logger.info(`TBO TravelAgent Backend running on port ${PORT}`);
});

export default app;

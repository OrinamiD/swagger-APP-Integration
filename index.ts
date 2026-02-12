import express from "express";

import swaggerUi from "swagger-ui-express";

import rateLimit from "express-rate-limit";

import cors from "cors";

import helmet from "helmet";

import { port } from "./src/configs/env.js";

import swaggerSpec from "./src/configs/swagger.config.js";

import router from "./src/routes/index.route.js";

const app = express();

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTION"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.json());

app.use(helmet());

if (process.env.NODE_ENV === "production") {
  app.set("trust proxy", 1);
}

// Rate limiter
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: "Too many requests from this IP, please try again later.",
});
app.use(limiter);

// Swagger
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// // Main routes
app.use("/api", router);

app.use(
  (
    err: any,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction,
  ) => {
    if (err instanceof SyntaxError && "body" in err) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid JSON format." });
    }
    next(err);
  },
);

app.use(
  (
    err: any,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction,
  ) => {
    console.error("Unhandled error:", err.message);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  },
);

app.listen(port, () => {
  try {
    console.log(`Server running on port ${port}`);
  } catch (error) {
    console.log("Error connecting to server", error);
  }
});

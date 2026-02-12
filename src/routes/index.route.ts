import express, { Router } from "express";

const router: Router = express.Router();

import userRoute from "./user.route.js";

router.use("/users", userRoute);

export default router;

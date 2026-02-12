import express, { Router } from "express";
import { getAllUsers, getUserById } from "../controllers/user.controller.js";
import { validateId } from "../middlewares/user.middleware.js";

const router: Router = express.Router();

/**
 * @swagger
 * /api/users/get-all-users/:
 *   get:
 *     summary: Get all users
 *     tags: [user]
 *     responses:
 *       200:
 *         description: Users fetched successfully
 */
router.get("/get-all-users", getAllUsers);

/**
 * @swagger
 * /api/users/get-user/{id}:
 *   get:
 *     summary: Get user by ID
 *     tags: [user]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: number
 *     responses:
 *       200:
 *         description: User fetched successfully
 */
router.get("/get-user/:id", validateId, getUserById);

export default router;

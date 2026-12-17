import express from "express";
import {
  register,
  login,
  logout,
  refresh,
} from "../controllers/auth.controller";
import { isAuthenticated } from "../middlewares/auth.middleware";
import { validate } from "../middlewares/validate.middlware";
import { loginSchema, registerSchema } from "../validations/auth.validator";

const router = express.Router();

/**
 * @openapi
 * tags:
 *   - name: Authentication
 *     description: User registration, login and logout APIs
 */

/**
 * @openapi
 * /api/v1/auth/register:
 *   post:
 *     tags:
 *       - Authentication
 *     summary: Register a new customer
 *     description: Creates a new customer account. Password is hashed before storing in the database.
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *             properties:
 *               name:
 *                 type: string
 *                 example: Athul Devan
 *               email:
 *                 type: string
 *                 format: email
 *                 example: athul@example.com
 *               userName:
 *                 type: string
 *                 example: athul123
 *               password:
 *                 type: string
 *                 format: password
 *                 example: StrongPassword123
 *
 *     responses:
 *       200:
 *         description: User created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 message:
 *                   type: string
 *                   example: User created successfully
 *
 *       400:
 *         description: Invalid request data
 *
 *       409:
 *         description: Email or username already exists
 *
 *       500:
 *         description: Internal server error
 */
router.post("/register", validate(registerSchema), register);

/**
 * @openapi
 * /api/v1/auth/login:
 *   post:
 *     tags:
 *       - Authentication
 *     summary: Login user
 *     description: Authenticates a user using email and password. On successful login, generates access and refresh JWT tokens and stores them in HttpOnly cookies.
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: athul@gmail.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: athul@123
 *
 *     responses:
 *       200:
 *         description: Successfully logged in
 *         headers:
 *           Set-Cookie:
 *             description: Sets accessToken and refreshToken as HttpOnly cookies.
 *             schema:
 *               type: string
 *               example: accessToken=jwt-token; HttpOnly
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 message:
 *                   type: string
 *                   example: Successfully logged in
 *                 accessToken:
 *                   type: string
 *                   description: Generated access JWT
 *
 *       404:
 *         description: User with this email does not exist
 *
 *       401:
 *         description: Invalid email or password
 *
 *       500:
 *         description: Internal server error
 */
router.post("/login", validate(loginSchema), login);

/**
 * @openapi
 * /api/v1/auth/logout:
 *   post:
 *     tags:
 *       - Authentication
 *     summary: Logout authenticated user
 *     description: Revokes the refresh token in the database and clears the accessToken and refreshToken cookies.
 *
 *     security:
 *       - cookieAuth: []
 *
 *     responses:
 *       200:
 *         description: Successfully logged out
 *         headers:
 *           Set-Cookie:
 *             description: Clears accessToken and refreshToken cookies.
 *             schema:
 *               type: string
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 message:
 *                   type: string
 *                   example: logout successfully
 *
 *       401:
 *         description: Unauthorized - authentication cookie missing or invalid
 *
 *       500:
 *         description: Internal server error
 */
router.post("/logout", isAuthenticated, logout);

router.get("/refresh", refresh);

export default router;

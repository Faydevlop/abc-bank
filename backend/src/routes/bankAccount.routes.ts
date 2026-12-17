import express from "express";
import { isAuthenticated } from "../middlewares/auth.middleware";
import { openBankAccount } from "../controllers/bank.controller";
import { createBankAccountSchema } from "../validations/bank.validator";
import { validate } from "../middlewares/validate.middlware";

const router = express.Router();

router.post(
  "/openAccount",
  isAuthenticated,
  validate(createBankAccountSchema),
  openBankAccount,
);

export default router;

/**
 * @swagger
 * /api/v1/openAccount:
 *   post:
 *     summary: Open a new bank account
 *     description: Creates a bank account for the currently authenticated user. Each user can have only one bank account.
 *     tags:
 *       - Bank Account
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Account created successfully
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
 *                   example: Account created successfully
 *
 *       400:
 *         description: Account already exists
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: fail
 *                 message:
 *                   type: string
 *                   example: Account already exist
 *
 *       401:
 *         description: Authentication required
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: error
 *                 message:
 *                   type: string
 *                   example: Authentication required
 *
 *       500:
 *         description: Internal server error
 */

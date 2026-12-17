import { z } from "zod";

export const createBankAccountSchema = z.object({
  accountNumber: z
    .string()
    .regex(/^\d{10,18}$/, "Account number must contain 10–18 digits"),

  balance: z.number().nonnegative("Balance cannot be negative").default(0),
});

export type CreateBankAccountInput = z.infer<typeof createBankAccountSchema>;

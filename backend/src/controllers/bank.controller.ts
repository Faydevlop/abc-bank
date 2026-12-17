import type { Request, Response } from "express";
import prisma from "../lib/prisma";

export const openBankAccount = async function (req: Request, res: Response) {
  try {
    const user = req.user;
    console.log();

    if (!user) {
      return res.status(401).json({
        status: "error",
        message: "Authentication required",
      });
    }

    console.log(user);

    const isAccountAlreadyExists = await prisma.bankAccount.findUnique({
      where: { userId: user.id },
    });

    if (isAccountAlreadyExists) {
      return res.status(400).json({
        status: "fail",
        message: "Account already exist",
      });
    }
    const accountNumber = generateAccountNumber();
    await prisma.bankAccount.create({
      data: {
        accountNumber: accountNumber,
        balance: 0,
        createdAt: new Date(),
        userId: user.id,
      },
    });

    return res.status(201).json({
      status: "success",
      message: "Account created successfully",
    });
  } catch (e) {
    throw new Error(`Something went wrong : ${e}`);
  }
};

//////////////

function generateAccountNumber() {
  let accountNumber: number = 0;
  for (let i = 0; i < 12; i++) {
    let randomNumber = Math.floor(Math.random() * 10);
    accountNumber = accountNumber * 10 + randomNumber;
  }
  return accountNumber;
}



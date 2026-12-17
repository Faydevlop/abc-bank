import { Request, Response, NextFunction } from "express";
import bcrypt from "bcrypt";
import prisma from "../lib/prisma";
import {
  generateAccessToken,
  generateRefreshToken,
  hashToken,
} from "../lib/jwt";
import jwt from "jsonwebtoken";

const REFRESH_TOKEN_LIFETIME = 7 * 24 * 60 * 60 * 1000;
const REFRESH_TOKEN_SECRET_KEY = process.env.SECRET_KEY;

//register
export async function register(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { name, email, userName, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 6);
    const user = await prisma.user.create({
      data: {
        name: name,
        email: email,
        userName: userName,
        role: "customer",
        password: hashedPassword,
      },
    });
    if (!user) {
      return res.status(200).json({
        status: "success",
        message: "failed to create the user",
      });
    }
    return res.status(200).json({
      status: "success",
      message: "User created successfully",
    });
  } catch (err) {
    console.log(err);
    next(err);
  }
}

//login
export async function login(req: Request, res: Response, next: NextFunction) {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({
    where: {
      email: email,
    },
  });
  if (!user) {
    return res.status(404).json({
      status: "false",
      message: "User with this email does not exist",
    });
  }

  const isPasswordCorrect = await bcrypt.compare(password, user.password);

  if (isPasswordCorrect && user) {
    const accessToken = await generateAccessToken(user.id, user.role);
    const refreshToken = await generateRefreshToken(user.id, user.role);

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 15 * 60 * 1000,
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    await prisma.refreshToken.create({
      data: {
        userId: user.id.toString(),
        revokedAt: null,
        tokenHash: refreshToken,
        expiresAt: new Date(Date.now() + REFRESH_TOKEN_LIFETIME),
      },
    });

    return res.status(200).json({
      status: "success",
      message: "Successfully logged in",
      accessToken: accessToken,
    });
  }
}

//logout
export async function logout(req: Request, res: Response) {
  const { id } = req.body;
  if (!id) {
    return res.status(200).json({
      status: "success",
      message: "successfully logged out",
    });
  }
  const refreshToken = req.cookies?.refreshToken;
  const tokenHash = hashToken(refreshToken);

  if (refreshToken) {
    await prisma.refreshToken.updateMany({
      where: {
        tokenHash: tokenHash,
        revokedAt: null,
      },
      data: {
        revokedAt: new Date(),
      },
    });
  }

  // clear cookie
  res.clearCookie("accessToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });

  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
  });
  return res.status(200).json({
    status: "success",
    message: "logout successfully",
  });
}

//refresh
export async function refresh(req: Request, res: Response) {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      return res.status(401).json({
        status: "fail",
        message: "Refresh token not found",
      });
    }

    const hashedToken = hashToken(refreshToken);
    //validating the refresh token

    const isValid = jwt.verify(
      refreshToken,
      REFRESH_TOKEN_SECRET_KEY as string,
    );

    if (!isValid) {
      return res.status(401).json({
        status: "success",
        message: "Invalid Refresh token",
      });
    }
    const storedToken = await prisma.refreshToken.findFirst({
      where: {
        tokenHash: hashedToken,
      },
    });

    if (
      !storedToken ||
      storedToken.revokedAt ||
      storedToken.expiresAt <= new Date()
    ) {
      return res.status(401).json({
        status: "fail",
        message: "Invalid or expired refresh token",
      });
    }

    await prisma.refreshToken.update({
      where: {
        id: storedToken.id,
      },
      data: {
        revokedAt: new Date(Date.now()),
      },
    });

    const user = await prisma.user.findUnique({
      where: {
        id: storedToken.id,
      },
    });
    if (!user) {
      return res.status(404).json({
        status: "failed",
        message: "No such user found",
      });
    }

    //new access token, new refresh token,
    const newAccessToken = generateAccessToken(user.id, user.role);

    res.cookie("accessToken", newAccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      status: "success",
      message: "Token rotated successfully",
    });
  } catch (e) {
    console.error("Something went wrong");
    return res.json(e);
  }
}
export async function getMe(req: Request, res: Response) {
  const user = await prisma.user.findUnique({
    where: {
      id: req.user?.id,
    },
  });

  if (!user) {
    return res.status(200).json({
      status: "no user found",
    });
  }

  res.json({
    status: "success",
    message: "user found successfully",
    data: user,
  });
}

import jwt from "jsonwebtoken";
import { Role } from "../generated/prisma/enums";
import crypto from "crypto";

const SECRET_KEY = process.env.JWT_SECRET || "access";

export const generateAccessToken = async function (id: string, role: Role) {
  const accessToken = jwt.sign({ id, role }, SECRET_KEY, {
    expiresIn: "15m",
  });

  hashToken(accessToken);
  return accessToken;
};

export const generateRefreshToken = async (id: string, role: Role) => {
  const refreshToken = jwt.sign({ id, role }, SECRET_KEY, { expiresIn: "1h" });
  hashToken(refreshToken);
  return refreshToken;
};

export function hashToken(token: string) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

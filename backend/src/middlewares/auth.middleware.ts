import { Request, Response } from "express";
import { Role } from "../generated/prisma/enums";
import jwt from "jsonwebtoken";

interface jwtPayload {
  id: string;
  role: Role;
}

export const isAuthenticated = async function (req: Request, res: Response) {
  try {
    const token = req.cookies.accessToken;
    console.log(token, "from auth middleware");
    if (!token) {
      return res.status(401).json({
        status: "success",
        message: "no user found",
      });
    }

    //verify jwt
    const decoded = jwt.verify(token, process.env.SECRET_KEY as string);
    const user = decoded as jwtPayload;
    if (decoded) {
      req.user = {
        id: user.id,
        role: user.role,
      };
    }
  } catch (error) {
    console.log(error);
    return res.status(400).json({
      message: "something went wrong",
    });
  }
};

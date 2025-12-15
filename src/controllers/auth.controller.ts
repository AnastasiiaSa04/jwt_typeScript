import type { Request, Response } from "express";
import jwt, { type SignOptions } from "jsonwebtoken";
import bcrypt from "bcrypt";
import { findUserByUsername, findUserById } from "../services/user.service.js";

const JWT_SECRET = process.env.JWT_SECRET!;
const TOKEN_EXPIRATION = process.env.TOKEN_EXPIRATION ?? "1h";

export const login = (req: Request, res: Response) => {
  const { username, password } = req.body;
  const user = findUserByUsername(username);

  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const payload = { id: user.id, username: user.username, role: user.role };
  const options: SignOptions = { expiresIn: TOKEN_EXPIRATION as any };

  const token = jwt.sign(payload, JWT_SECRET, options);

  res.json({ token });
};

export const refreshToken = (req: Request & { user?: any }, res: Response) => {
  if (!req.user) return res.status(401).json({ message: "Unauthorized" });

  const user = findUserById(req.user.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  const payload = { id: user.id, username: user.username, role: user.role };
  const options: SignOptions = { expiresIn: TOKEN_EXPIRATION as any };

  const newToken = jwt.sign(payload, JWT_SECRET, options);

  res.json({ token: newToken });
};



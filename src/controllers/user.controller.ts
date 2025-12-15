import type { Request, Response } from "express";
import { updateEmail, deleteUser, updateRole } from "../services/user.service.js";

export const updateUserEmail = (req: Request & { user?: any }, res: Response) => {
  const { email } = req.body;
  const user = updateEmail(req.user.id, email);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json({ message: "Email updated", user });
};

export const deleteUserAccount = (req: Request & { user?: any }, res: Response) => {
  const success = deleteUser(req.user.id);
  if (!success) return res.status(404).json({ message: "User not found" });
  res.json({ message: "Account deleted" });
};

export const updateUserRole = (req: Request & { user?: any }, res: Response) => {
  const { id, role } = req.body;
  const user = updateRole(id, role);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json({ message: "User role updated", user });
};

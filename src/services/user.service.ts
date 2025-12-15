import bcrypt from "bcrypt";

export interface User {
  id: number;
  username: string;
  email: string;
  password: string;
  role: "user" | "admin";
}

export const users: User[] = [
  { id: 1, username: "Max", email: "max@gmail.com", password: bcrypt.hashSync("max123", 10), role: "admin" },
  { id: 2, username: "Nastya", email: "nastya@gmail.com", password: bcrypt.hashSync("nastya123", 10), role: "user" },
];

export const findUserByUsername = (username: string) => users.find(u => u.username === username);
export const findUserById = (id: number) => users.find(u => u.id === id);

export const updateEmail = (id: number, email: string) => {
  const user = users.find(u => u.id === id);
  if (user) user.email = email;
  return user;
};

export const deleteUser = (id: number) => {
  const index = users.findIndex(u => u.id === id);
  if (index !== -1) users.splice(index, 1);
  return index !== -1;
};

export const updateRole = (id: number, role: "user" | "admin") => {
  const user = users.find(u => u.id === id);
  if (user) user.role = role;
  return user;
};

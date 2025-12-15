import express, {type  Application } from "express";
import cors from "cors";
import "dotenv/config";

import authRouter from "./routes/auth.router.js";
import userRouter from "./routes/user.router.js";

const startServer = (): void => {
  const app: Application = express();

  app.use(cors());
  app.use(express.json());

  app.use("/auth", authRouter);
  app.use("/users", userRouter);

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, () => console.log(`Server running on port ${port}`));
};

export default startServer;


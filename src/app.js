import express from "express";
import helmet from "helmet";
import cors from "cors";

const app = express();

app.use(cors());

app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (_, res) => {
  return res.send("Hi from Server!!");
});

import aiRoutes from "./routes/ai.routes.js";

app.use("/api/v1/ai", aiRoutes);

export default app;

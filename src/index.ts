import express from "express";
import router from "./routes/index";
import { env } from "./config/env";
const app = express();
app.use(express.json());
app.use("/", router);
app.listen(env.PORT, () => {
  console.log(`Server running on http://localhost:${env.PORT}`);
});
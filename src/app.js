import express from "express";
import morgan from "morgan";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import authRoutes from "./routes/auth.js";
import eventosRoutes from "./routes/eventos.js";
import adminRoutes from "./routes/admin.js";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(morgan("dev"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.set("views", path.join(__dirname, "../views"));
app.set("view engine", "pug");

app.get("/", (req,res)=> res.redirect("/admin"));

app.use("/api/auth", authRoutes);
app.use("/api/eventos", eventosRoutes);
app.use("/admin", adminRoutes);

export default app;

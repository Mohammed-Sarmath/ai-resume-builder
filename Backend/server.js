import express from "express";
import cors from "cors";
import resumeRoute from "./resume.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/generate", resumeRoute);

app.listen(5000, () => console.log("Backend running"));

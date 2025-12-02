import express from "express";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import conferenceRoutes from "./routes/conferenceRoutes.js";
import registrationRoutes from "./routes/registrationRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());

// BASE ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/conferences", conferenceRoutes); // plural
app.use("/api/registration", registrationRoutes);

app.listen(5000, () => console.log("Server running on port 5000"));

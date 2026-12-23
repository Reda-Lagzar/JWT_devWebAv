import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import loginRoutes from "./routes/login_routes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware JSON
app.use(express.json());

// Routes d'authentification
app.use("/", loginRoutes);

mongoose
  .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/bibliotheque")
  .then(() => {
    console.log("Connecté à MongoDB");
    app.listen(PORT, () => {
      console.log(`Serveur démarré sur le port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Erreur de connexion MongoDB :", err);
  });

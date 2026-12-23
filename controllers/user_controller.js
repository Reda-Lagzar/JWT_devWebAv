import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export async function register(req, resp) {
  try {
    // Recuperer les donnees
    const { userName, password } = req.body;

    if (!userName || !password) {
      return resp.status(400).json("Champs obligatoires");
    }

    // Verifier si le username existe
    const existingUser = await User.findOne({
      userName: userName
    });

    if (existingUser) {
      return resp.status(409).json("Utilisateur deja existant");
    }

    // Generer le salt
    const salt = await bcrypt.genSalt();

    // Hacher le mot de passe
    const hashedPassword = await bcrypt.hash(password, salt);

    // Enregistrer l'utilisateur
    await User.create({
      userName: userName,
      password: hashedPassword,
      role: "USER"
    });

    return resp.status(201).json("User bien enregistre");
  } catch (error) {
    return resp.status(500).json("Erreur serveur");
  }
}

export async function login(req, resp) {
  try {
    // Recuperer username et password
    const { userName, password } = req.body;

    if (!userName || !password) {
      return resp.status(400).json("Identifiants obligatoires");
    }

    // Rechercher l'utilisateur
    const user = await User.findOne({
      userName: userName
    });

    if (!user) {
      return resp.status(401).json("Nom d'utilisateur ou mot de passe incorrect");
    }

    // Verifier le mot de passe
    const res = await bcrypt.compare(password, user.password);

    if (!res) {
      return resp.status(401).json("Nom d'utilisateur ou mot de passe incorrect");
    }

    // Generation du token JWT
    const token = jwt.sign(
      {
        username: userName,
        role: user.role
      },
      process.env.SECRET,
      {
        algorithm: "HS256",
        expiresIn: "1h"
      }
    );

    // Envoyer le token au client
    return resp.json(token);
  } catch (error) {
    return resp.status(500).json("Erreur serveur");
  }
}

// ========== Dépendances ==========
const express = require("express");
const mongoose = require("mongoose");
// Chargement des variables d'environnement depuis config/.env
require("dotenv").config({ path: "./config/.env" });

// Import du modèle User défini dans models/User.js
const User = require("./models/User");

// ========== Configuration Express ==========
const app = express();
// Middleware pour parser le corps des requêtes en JSON
app.use(express.json());

// ========== Routes de l'API REST ==========

// GET : renvoyer tous les utilisateurs
// Méthode Mongoose : User.find() pour récupérer tous les documents
app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST : ajouter un nouveau utilisateur à la base de données
// Méthode Mongoose : new User() + .save() pour créer et enregistrer un document
app.post("/users", async (req, res) => {
  const user = new User({
    name: req.body.name,
    email: req.body.email,
    age: req.body.age,
  });

  try {
    const newUser = await user.save();
    res.status(201).json(newUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT : modifier un utilisateur par ID
// Méthode Mongoose : User.findByIdAndUpdate() pour mettre à jour un document
app.put("/users/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } // Retourne l'utilisateur mis à jour
    );
    res.json(updatedUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE : supprimer un utilisateur par ID
// Méthode Mongoose : User.findByIdAndDelete() pour supprimer un document
app.delete("/users/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "Utilisateur supprimé" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ========== Connexion MongoDB et démarrage du serveur ==========
// Connexion à la base (locale ou Mongo Atlas) puis démarrage d'Express
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connecté");
    app.listen(process.env.PORT, () => {
      console.log("Serveur démarré sur le port", process.env.PORT);
    });
  })
  .catch((err) => console.log(err));

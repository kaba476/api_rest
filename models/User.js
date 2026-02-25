// Import de Mongoose pour définir le schéma et le modèle
const mongoose = require("mongoose");

// Définition du schéma Mongoose pour un utilisateur
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  age: { type: Number, required: true },
});

// Export du modèle User pour l'utiliser dans server.js
module.exports = mongoose.model("User", userSchema);

const mongoose = require("mongoose");

// Dfinir le schema pour un utilisateur
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  age: { type: Number, required: true },
});

// Exporter le modeele
module.exports = mongoose.model("users", userSchema);

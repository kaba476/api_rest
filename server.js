const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const User = require("./models/users"); // le modele doit rester avec majuscule

const app = express();
app.use(express.json());


app.get("/users", async (req, res) => {
  try {
    const users = await User.find(); // ici User reste le modele
    res.json(users); // users est juste le tableau renvoyé
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


app.post("/users", async (req, res) => {
  const user = new User({ // User reste le modele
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

// DELETE : supprimer un utilisateur par ID
app.delete("/users/:id", async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: "Utilisateur supprimé" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT : modifier un utilisateur par ID
app.put("/users/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } // retourne lutilisateur mis ajour
    );
    res.json(updatedUser);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});



// Connecter MongoDB et demarrer le serveur
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connecte");
    app.listen(process.env.PORT, () => {
      console.log("Serveur demarre sur le port", process.env.PORT);
    });
  })
  .catch((err) => console.log(err));

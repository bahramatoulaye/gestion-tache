const mongoose = require('mongoose');

const utilisateurSchema = new mongoose.Schema({
  nom: String,
  email: { type: String, unique: true },
  motDePasse: String,
  role: { type: String, default: 'user' } // 'user' ou 'admin'
});

module.exports = mongoose.model('Utilisateur', utilisateurSchema);
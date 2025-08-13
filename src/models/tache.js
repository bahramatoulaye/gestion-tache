const mongoose = require('mongoose');

const tacheSchema = new mongoose.Schema({
  titre: String,
  description: String,
  statut: { type: String, default: 'à faire' },
  priorite: { type: String, default: 'moyenne' },
  utilisateur: { type: mongoose.Schema.Types.ObjectId, ref: 'Utilisateur' } // Attribution
});

module.exports = mongoose.model('Tache', tacheSchema);
const Utilisateur = require('../models/utilisateur');

exports.lister = async (req, res) => {
  const utilisateurs = await Utilisateur.find();
  res.json(utilisateurs);
};

exports.afficher = async (req, res) => {
  const utilisateur = await Utilisateur.findById(req.params.id);
  if (!utilisateur) return res.status(404).json({ message: 'Utilisateur non trouvé' });
  res.json(utilisateur);
};

exports.supprimer = async (req, res) => {
  await Utilisateur.findByIdAndDelete(req.params.id);
  res.json({ message: 'Utilisateur supprimé' });
};

exports.modifier = async (req, res) => {
  const utilisateur = await Utilisateur.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(utilisateur);
};
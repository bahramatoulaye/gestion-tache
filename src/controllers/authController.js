const Utilisateur = require('../models/utilisateur');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

exports.inscription = async (req, res) => {
  const { nom, email, motDePasse } = req.body;
  const hash = await bcrypt.hash(motDePasse, 10);
  await Utilisateur.create({ nom, email, motDePasse: hash });
  res.json({ message: 'Inscription réussie' });
};

exports.connexion = async (req, res) => {
  const { email, motDePasse } = req.body;
  const utilisateur = await Utilisateur.findOne({ email });
  if (!utilisateur) return res.json({ message: 'Utilisateur non trouvé' });
  const valide = await bcrypt.compare(motDePasse, utilisateur.motDePasse);
  if (!valide) return res.json({ message: 'Mot de passe incorrect' });
  const token = jwt.sign({ id: utilisateur._id }, 'secret');
  res.json({ token });
};
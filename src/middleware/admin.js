const jwt = require('jsonwebtoken');
const Utilisateur = require('../models/utilisateur');

module.exports = async (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Token manquant' });

  try {
    const decoded = jwt.verify(token, 'secret');
    const user = await Utilisateur.findById(decoded.id);
    if (user.role !== 'admin') return res.status(403).json({ message: 'Accès refusé' });
    next();
  } catch {
    res.status(401).json({ message: 'Token invalide' });
  }
};
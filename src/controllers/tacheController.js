const Tache = require('../models/tache');

exports.lister = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 5;
  const skip = (page - 1) * limit;

  const filtre = {};
  if (req.query.statut) filtre.statut = req.query.statut;
  if (req.query.priorite) filtre.priorite = req.query.priorite;
  if (req.query.utilisateur) filtre.utilisateur = req.query.utilisateur;
  if (req.query.q) {
    filtre.$or = [
      { titre: { $regex: req.query.q, $options: 'i' } },
      { description: { $regex: req.query.q, $options: 'i' } }
    ];
  }

  const taches = await Tache.find(filtre).skip(skip).limit(limit);
  const total = await Tache.countDocuments(filtre);

  res.json({
    total,
    page,
    pages: Math.ceil(total / limit),
    taches
  });
};

exports.afficher = async (req, res) => {
  const tache = await Tache.findById(req.params.id);
  if (!tache) return res.status(404).json({ message: 'Tâche non trouvée' });
  res.json(tache);
};

exports.ajouter = async (req, res) => {
  const tache = await Tache.create(req.body);
  res.json(tache);
};

exports.modifier = async (req, res) => {
  const tache = await Tache.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(tache);
};

exports.supprimer = async (req, res) => {
  await Tache.findByIdAndDelete(req.params.id);
  res.json({ message: 'Tâche supprimée' });
};
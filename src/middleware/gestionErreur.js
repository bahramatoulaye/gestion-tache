// Middleware pour gérer les erreurs
const gestionErreur = ((err, req, res, next) => {
    console.error(err.stack); // Affiche l'erreur complète dans la console
    res.status(500).json({ message: 'Internal Server Error', error: err.message });
});

module.exports = gestionErreur;
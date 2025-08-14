require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const authRoutes = require('./routes/auth');
const tacheRoutes = require('./routes/tache');
const utilisateurRoutes = require('./routes/utilisateur');
const gestionErreur = require('./middleware/gestionErreur');
const app = express();
app.use(express.json());


// Middleware pour gérer les erreurs:
app.use(gestionErreur);
// Connexion à MongoDB
mongoose.connect('mongodb://localhost:27017/gestion-taches', {
  useUnifiedTopology: true
})
.then(() => console.log('Connecté à MongoDB'))
.catch((err) => console.error('Erreur MongoDB:', err));

app.use('/auth', authRoutes);
app.use('/taches', tacheRoutes);
app.use('/utilisateurs', utilisateurRoutes);


app.listen(process.env.PORT, () => console.log('Serveur sur 3000'));
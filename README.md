# Gestion des Tâches d'une Équipe

Ce projet est une application Node.js/MongoDB pour gérer les tâches d'une équipe, avec authentification JWT, gestion des utilisateurs, rôles (admin), attribution et recherche de tâches.

## Fonctionnalités principales

- Authentification des utilisateurs (JWT)
- Rôles : utilisateur et admin (l’admin a tous les droits)
- Gestion des membres (CRUD utilisateur par admin)
- Ajout, modification, suppression, affichage de tâches
- Attribution des tâches à un utilisateur
- Filtrage et recherche des tâches (par statut, priorité, mot-clé, utilisateur)
- Pagination des tâches
- Suppression de toutes les tâches (admin uniquement)

## Installation

1. **Cloner le projet**  
   ```
   git clone <lien-du-repo>
   cd gestion-tache
   ```

2. **Installer les dépendances**  
   ```
   npm install
   ```

3. **Créer un fichier `.env` à la racine**  
   ```
   MONGODB_URI=mongodb://localhost:27017/gestion-taches
   JWT_SECRET=secret
   PORT=3000
   ```

4. **Lancer MongoDB** (en local)

5. **Démarrer le serveur**  
   ```
   node src/app.js
   ```

## Dépendances à installer

Si ce n’est pas déjà fait, installe ces paquets :
```
npm install express mongoose bcrypt jsonwebtoken dotenv
```

## Utilisation

- Utilise Postman ou Thunder Client pour tester les routes.
- Pour les routes protégées (admin), ajoute le header :  
  `Authorization: Bearer <votre_token_jwt>`

## Exemple de création d’un utilisateur admin

Crée un utilisateur avec le champ `"role": "admin"` dans la base de données pour tester les droits admin.

---

## Auteur

Projet réalisé pour l’apprentissage de Node.js et MongoDB.
const express = require('express');
const router = express.Router();
const utilisateurCtrl = require('../controllers/utilisateurController');
const admin = require('../middleware/admin');

router.get('/', admin, utilisateurCtrl.lister);
router.get('/:id', admin, utilisateurCtrl.afficher);
router.delete('/:id', admin, utilisateurCtrl.supprimer);
router.put('/:id', admin, utilisateurCtrl.modifier);

module.exports = router;
const express = require('express');
const router = express.Router();
const tacheCtrl = require('../controllers/tacheController');
const admin = require('../middleware/admin');

router.get('/', tacheCtrl.lister);
router.get('/:id', tacheCtrl.afficher);
router.post('/', tacheCtrl.ajouter);
router.put('/:id', tacheCtrl.modifier);
router.delete('/', admin, async (req, res) => {
  // Action réservée à l’admin
});

module.exports = router;
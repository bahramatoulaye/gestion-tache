const express = require('express');
const router = express.Router();
const auth = require('../controllers/authController');

router.post('/inscription', auth.inscription);
router.post('/connexion', auth.connexion);

module.exports = router;

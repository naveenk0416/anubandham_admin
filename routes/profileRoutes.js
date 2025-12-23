const express = require('express');
const router = express.Router();
const { createProfile } = require('../controllers/profileController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').post(protect, createProfile);

module.exports = router;

const express = require('express');
const { protect, signUp, login } = require('../controllers/authController');
const { getMe, getUser, updateMe } = require('../controllers/userController');

const router = express.Router();

router.post('/signup', signUp);
router.post('/login', login);

router.use(protect);

router.get('/me', getMe, getUser);
router.patch('/updateMe', updateMe);

module.exports = router;

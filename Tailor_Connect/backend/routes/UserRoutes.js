import express from 'express';
import { SignupUser } from '../controllers/UserSignupController.js';
import { loginUser } from '../controllers/UserLoginController.js';

const router = express.Router();

router.post('/login', loginUser);
router.post('/signup', SignupUser);


export default router;

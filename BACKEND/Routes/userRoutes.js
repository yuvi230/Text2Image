import express from 'express';
import {
   signUpController,
   loginController,
   userCredits
} from '../controllers/user.controllers.js';

import { authUser } from '../middlewares/auth.js';

const router = express.Router();

// Public routes
router.post('/signUp', signUpController);
router.post('/login', loginController);

// Protected route
router.get('/credits', authUser, userCredits); // ✅ Use GET for fetching data

export default router;

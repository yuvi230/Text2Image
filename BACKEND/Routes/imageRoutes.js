import express from 'express'
import { imageController } from '../controllers/image.controller.js';
import { authUser } from '../middlewares/auth.js';

const imageRoute = express.Router();

imageRoute.post('/generate-image', authUser, imageController)

export default imageRoute
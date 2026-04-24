import * as UserController from '../controllers/UserController.js';
import express from "express";

const userRoutes = express.Router();

userRoutes.post('/register', UserController.register);
userRoutes.post('/login', UserController.login);
userRoutes.post('/check-email', UserController.checkEmail);

export default userRoutes;
import express from 'express';
import * as PortalController from '../controllers/portalController.js';

const portalRoutes = express.Router();

portalRoutes.post('/register', PortalController.register);
portalRoutes.post('/login', PortalController.login);

export default portalRoutes;

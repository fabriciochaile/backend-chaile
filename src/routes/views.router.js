import { Router } from 'express';
import BurgersManager from '../data/BurgersManager.js';

const router = Router();
const burgersManager = new BurgersManager();

router.get('/', (req, res) => {
  res.render('home', { burgers: burgersManager.getBurgers() });
});

router.get('/contacto', (req, res) => {
  res.render('contacto');
});

router.get('/realtimeproducts', (req, res) => {
  res.render('realTimeProducts');
});

export default router;
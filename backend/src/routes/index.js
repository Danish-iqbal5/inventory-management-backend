import express from 'express';

// import authRoutes from './auth.routes.js';
import productRoutes from './product.routes.js';
// import aiRoutes from './ai.routes.js';

const router = express.Router();

// router.use('/auth', authRoutes);
router.use('/products', productRoutes);
// router.use('/ai', aiRoutes);

export default router;
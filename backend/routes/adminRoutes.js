import express from 'express';
import { getAnalytics, verifyRescueCenter } from '../controllers/adminController.js';
import { protect, authorizeRoles } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/analytics', protect, authorizeRoles('admin'), getAnalytics);
router.put('/verify-center/:id', protect, authorizeRoles('admin'), verifyRescueCenter);

export default router;

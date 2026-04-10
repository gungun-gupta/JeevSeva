import express from 'express';
import { acceptRescueTask, updateRescueTaskStatus } from '../controllers/rescueTaskController.js';
import { protect, authorizeRoles } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/:reportId', protect, authorizeRoles('volunteer', 'center'), acceptRescueTask);
router.put('/:id', protect, authorizeRoles('volunteer', 'center'), updateRescueTaskStatus);

export default router;

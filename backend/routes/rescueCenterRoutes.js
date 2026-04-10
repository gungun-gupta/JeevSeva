import express from 'express';
import { getRescueCenters, createRescueCenter, getRescueCenterById } from '../controllers/rescueCenterController.js';
import { protect, authorizeRoles } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getRescueCenters)
  .post(protect, authorizeRoles('center', 'admin'), createRescueCenter);

router.route('/:id')
  .get(getRescueCenterById);

export default router;

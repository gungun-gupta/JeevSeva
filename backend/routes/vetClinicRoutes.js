import express from 'express';
import { getVetClinics, createVetClinic } from '../controllers/vetClinicController.js';
import { protect, authorizeRoles } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getVetClinics)
  .post(protect, authorizeRoles('admin'), createVetClinic);

export default router;

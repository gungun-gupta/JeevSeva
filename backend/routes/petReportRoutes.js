import express from 'express';
import { getPetReports, createPetReport, getPetReportById } from '../controllers/petReportController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getPetReports)
  .post(protect, createPetReport);

router.route('/:id')
  .get(getPetReportById);

export default router;

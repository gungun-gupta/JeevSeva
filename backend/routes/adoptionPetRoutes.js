import express from 'express';
import { getAdoptionPets, createAdoptionPet, getAdoptionPetById } from '../controllers/adoptionPetController.js';
import { protect } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(getAdoptionPets)
  .post(protect, createAdoptionPet);

router.route('/:id')
  .get(getAdoptionPetById);

export default router;

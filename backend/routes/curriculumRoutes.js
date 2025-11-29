import express from 'express';
import {
  getCurriculum,
  getModule,
  updateProgress,
  createModule
} from '../controllers/curriculumController.js';
import { protect, authorizeRoles } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getCurriculum)
  .post(authorizeRoles('admin'), createModule);

router.get('/:id', getModule);
router.put('/:id/progress', updateProgress);

export default router;


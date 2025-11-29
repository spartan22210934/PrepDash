import express from 'express';
import {
  uploadResume,
  getResumes,
  getResume,
  addAISuggestions,
  applySuggestion,
  updateProgress,
  upload
} from '../controllers/resumeController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.post('/upload', upload.single('resume'), uploadResume);
router.get('/', getResumes);
router.get('/:id', getResume);
router.post('/:id/suggestions', addAISuggestions);
router.put('/:id/suggestions/:suggestionId', applySuggestion);
router.put('/:id/progress', updateProgress);

export default router;


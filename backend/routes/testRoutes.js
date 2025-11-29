import express from 'express';
import {
  submitTest,
  getTestResults,
  getTestResult,
  getLatestScore
} from '../controllers/testController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getTestResults)
  .post(submitTest);

router.get('/latest', getLatestScore);
router.get('/:id', getTestResult);

export default router;


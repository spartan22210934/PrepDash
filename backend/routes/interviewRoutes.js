import express from 'express';
import {
  getInterviews,
  getInterview,
  createInterview,
  updateInterview,
  deleteInterview
} from '../controllers/interviewController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getInterviews)
  .post(createInterview);

router.route('/:id')
  .get(getInterview)
  .put(updateInterview)
  .delete(deleteInterview);

export default router;


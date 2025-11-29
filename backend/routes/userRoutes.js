import express from 'express';
import {
  getUsers,
  getUser
} from '../controllers/userController.js';
import { protect, authorizeRoles } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);
router.use(authorizeRoles('admin'));

router.route('/').get(getUsers);
router.route('/:id').get(getUser);

export default router;


import express from 'express';
import {
  applyLeave,
  getAllLeaves,
  getLeavesByEmployee,
  updateLeaveStatus,
  deleteLeave,
} from '../controllers/leave.controller';
import { authenticate, authorize } from '../middleware/auth';

const router = express.Router();

router.post('/', authenticate, applyLeave);
router.get('/', authenticate, authorize('Admin', 'HR', 'Manager'), getAllLeaves);
router.get('/employee/:employeeId', authenticate, getLeavesByEmployee);
router.put('/:id/status', authenticate, authorize('Admin', 'HR', 'Manager'), updateLeaveStatus);
router.delete('/:id', authenticate, deleteLeave);

export default router;


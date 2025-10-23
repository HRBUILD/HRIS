import express from 'express';
import {
  checkIn,
  checkOut,
  getAttendanceByEmployee,
  getAllAttendance,
} from '../controllers/attendance.controller';
import { authenticate, authorize } from '../middleware/auth';

const router = express.Router();

router.post('/checkin', authenticate, checkIn);
router.post('/checkout', authenticate, checkOut);
router.get('/employee/:employeeId', authenticate, getAttendanceByEmployee);
router.get('/', authenticate, authorize('Admin', 'HR', 'Manager'), getAllAttendance);

export default router;


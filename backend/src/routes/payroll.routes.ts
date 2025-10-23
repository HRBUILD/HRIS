import express from 'express';
import {
  createPayroll,
  getAllPayrolls,
  getPayrollByEmployee,
  updatePayroll,
  deletePayroll,
} from '../controllers/payroll.controller';
import { authenticate, authorize } from '../middleware/auth';

const router = express.Router();

router.post('/', authenticate, authorize('Admin', 'HR'), createPayroll);
router.get('/', authenticate, authorize('Admin', 'HR'), getAllPayrolls);
router.get('/employee/:employeeId', authenticate, getPayrollByEmployee);
router.put('/:id', authenticate, authorize('Admin', 'HR'), updatePayroll);
router.delete('/:id', authenticate, authorize('Admin'), deletePayroll);

export default router;


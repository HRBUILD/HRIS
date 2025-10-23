import express from 'express';
import {
  getAllEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  getEmployeesByDepartment,
} from '../controllers/employee.controller';
import { authenticate, authorize } from '../middleware/auth';

const router = express.Router();

router.get('/', authenticate, getAllEmployees);
router.get('/:id', authenticate, getEmployeeById);
router.put('/:id', authenticate, authorize('Admin', 'HR'), updateEmployee);
router.delete('/:id', authenticate, authorize('Admin'), deleteEmployee);
router.get('/department/:departmentId', authenticate, getEmployeesByDepartment);

export default router;


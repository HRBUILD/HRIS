import express from 'express';
import {
  createDepartment,
  getAllDepartments,
  getDepartmentById,
  updateDepartment,
  deleteDepartment,
} from '../controllers/department.controller';
import { authenticate, authorize } from '../middleware/auth';

const router = express.Router();

router.post('/', authenticate, authorize('Admin', 'HR'), createDepartment);
router.get('/', authenticate, getAllDepartments);
router.get('/:id', authenticate, getDepartmentById);
router.put('/:id', authenticate, authorize('Admin', 'HR'), updateDepartment);
router.delete('/:id', authenticate, authorize('Admin'), deleteDepartment);

export default router;


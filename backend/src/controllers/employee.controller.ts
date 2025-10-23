import { Request, Response } from 'express';
import Employee from '../models/Employee';

export const getAllEmployees = async (req: Request, res: Response) => {
  try {
    const employees = await Employee.find()
      .select('-password')
      .populate('department');

    res.json({
      success: true,
      count: employees.length,
      employees,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getEmployeeById = async (req: Request, res: Response) => {
  try {
    const employee = await Employee.findById(req.params.id)
      .select('-password')
      .populate('department');

    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    res.json({ success: true, employee });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateEmployee = async (req: Request, res: Response) => {
  try {
    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).select('-password');

    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    res.json({ success: true, employee });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteEmployee = async (req: Request, res: Response) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);

    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    res.json({ success: true, message: 'Employee deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getEmployeesByDepartment = async (req: Request, res: Response) => {
  try {
    const employees = await Employee.find({ department: req.params.departmentId })
      .select('-password')
      .populate('department');

    res.json({
      success: true,
      count: employees.length,
      employees,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};


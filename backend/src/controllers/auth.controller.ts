import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Employee from '../models/Employee';

export const register = async (req: Request, res: Response) => {
  try {
    const { firstName, lastName, email, password, ...otherFields } = req.body;

    // Check if employee exists
    const existingEmployee = await Employee.findOne({ email });
    if (existingEmployee) {
      return res.status(400).json({ message: 'Employee already exists' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Generate employee ID
    const employeeCount = await Employee.countDocuments();
    const employeeId = `EMP${(employeeCount + 1).toString().padStart(5, '0')}`;

    // Create employee
    const employee = new Employee({
      employeeId,
      firstName,
      lastName,
      email,
      password: hashedPassword,
      ...otherFields,
    });

    await employee.save();

    // Create token
    const secret = process.env.JWT_SECRET || 'your-secret-key';
    const token = jwt.sign(
      { id: employee._id, role: employee.role },
      secret,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      success: true,
      token,
      employee: {
        id: employee._id,
        employeeId: employee.employeeId,
        firstName: employee.firstName,
        lastName: employee.lastName,
        email: employee.email,
        role: employee.role,
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    // Check if employee exists
    const employee = await Employee.findOne({ email });
    if (!employee) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, employee.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Check if employee is active
    if (employee.status !== 'Active') {
      return res.status(400).json({ message: 'Account is inactive' });
    }

    // Create token
    const secret = process.env.JWT_SECRET || 'your-secret-key';
    const token = jwt.sign(
      { id: employee._id, role: employee.role },
      secret,
      { expiresIn: '7d' }
    );

    res.json({
      success: true,
      token,
      employee: {
        id: employee._id,
        employeeId: employee.employeeId,
        firstName: employee.firstName,
        lastName: employee.lastName,
        email: employee.email,
        role: employee.role,
      },
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getMe = async (req: Request, res: Response) => {
  try {
    const employee = await Employee.findById(req.user?.id)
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


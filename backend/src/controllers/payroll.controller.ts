import { Request, Response } from 'express';
import Payroll from '../models/Payroll';

export const createPayroll = async (req: Request, res: Response) => {
  try {
    const payroll = new Payroll(req.body);
    await payroll.save();

    res.status(201).json({ success: true, payroll });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllPayrolls = async (req: Request, res: Response) => {
  try {
    const { month, year, status } = req.query;

    const query: any = {};
    if (month) query.month = parseInt(month as string);
    if (year) query.year = parseInt(year as string);
    if (status) query.paymentStatus = status;

    const payrolls = await Payroll.find(query)
      .populate('employeeId', 'firstName lastName employeeId department')
      .sort({ year: -1, month: -1 });

    res.json({
      success: true,
      count: payrolls.length,
      payrolls,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getPayrollByEmployee = async (req: Request, res: Response) => {
  try {
    const payrolls = await Payroll.find({ employeeId: req.params.employeeId })
      .sort({ year: -1, month: -1 });

    res.json({
      success: true,
      count: payrolls.length,
      payrolls,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updatePayroll = async (req: Request, res: Response) => {
  try {
    const payroll = await Payroll.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!payroll) {
      return res.status(404).json({ message: 'Payroll not found' });
    }

    res.json({ success: true, payroll });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deletePayroll = async (req: Request, res: Response) => {
  try {
    const payroll = await Payroll.findByIdAndDelete(req.params.id);

    if (!payroll) {
      return res.status(404).json({ message: 'Payroll not found' });
    }

    res.json({ success: true, message: 'Payroll deleted successfully' });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};


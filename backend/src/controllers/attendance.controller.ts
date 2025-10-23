import { Request, Response } from 'express';
import Attendance from '../models/Attendance';

export const checkIn = async (req: Request, res: Response) => {
  try {
    const { employeeId } = req.body;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Check if already checked in today
    const existingAttendance = await Attendance.findOne({
      employeeId,
      date: { $gte: today },
    });

    if (existingAttendance) {
      return res.status(400).json({ message: 'Already checked in today' });
    }

    const attendance = new Attendance({
      employeeId,
      date: new Date(),
      checkIn: new Date(),
      status: 'Present',
    });

    await attendance.save();

    res.status(201).json({ success: true, attendance });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const checkOut = async (req: Request, res: Response) => {
  try {
    const { employeeId } = req.body;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const attendance = await Attendance.findOne({
      employeeId,
      date: { $gte: today },
    });

    if (!attendance) {
      return res.status(404).json({ message: 'No check-in record found for today' });
    }

    if (attendance.checkOut) {
      return res.status(400).json({ message: 'Already checked out' });
    }

    const checkOutTime = new Date();
    const workHours = (checkOutTime.getTime() - attendance.checkIn.getTime()) / (1000 * 60 * 60);

    attendance.checkOut = checkOutTime;
    attendance.workHours = parseFloat(workHours.toFixed(2));

    await attendance.save();

    res.json({ success: true, attendance });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAttendanceByEmployee = async (req: Request, res: Response) => {
  try {
    const { employeeId } = req.params;
    const { startDate, endDate } = req.query;

    const query: any = { employeeId };

    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate as string),
        $lte: new Date(endDate as string),
      };
    }

    const attendance = await Attendance.find(query)
      .populate('employeeId', 'firstName lastName employeeId')
      .sort({ date: -1 });

    res.json({
      success: true,
      count: attendance.length,
      attendance,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllAttendance = async (req: Request, res: Response) => {
  try {
    const { date } = req.query;

    const query: any = {};

    if (date) {
      const targetDate = new Date(date as string);
      targetDate.setHours(0, 0, 0, 0);
      query.date = { $gte: targetDate };
    }

    const attendance = await Attendance.find(query)
      .populate('employeeId', 'firstName lastName employeeId department')
      .sort({ date: -1 });

    res.json({
      success: true,
      count: attendance.length,
      attendance,
    });
  } catch (error: any) {
    res.status(500).json({ success: false, message: error.message });
  }
};


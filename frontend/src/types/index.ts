export interface Employee {
  _id: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: Date;
  gender: 'Male' | 'Female' | 'Other';
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  department: Department | string;
  position: string;
  dateOfJoining: Date;
  employmentType: 'Full-Time' | 'Part-Time' | 'Contract' | 'Intern';
  salary: number;
  status: 'Active' | 'Inactive' | 'Terminated';
  role: 'Admin' | 'HR' | 'Manager' | 'Employee';
  createdAt: Date;
  updatedAt: Date;
}

export interface Department {
  _id: string;
  name: string;
  description: string;
  managerId?: Employee | string;
  employeeCount: number;
  status: 'Active' | 'Inactive';
  createdAt: Date;
  updatedAt: Date;
}

export interface Attendance {
  _id: string;
  employeeId: Employee | string;
  date: Date;
  checkIn: Date;
  checkOut?: Date;
  status: 'Present' | 'Absent' | 'Half-Day' | 'Late' | 'On-Leave';
  workHours?: number;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Leave {
  _id: string;
  employeeId: Employee | string;
  leaveType: 'Sick' | 'Casual' | 'Vacation' | 'Maternity' | 'Paternity' | 'Unpaid';
  startDate: Date;
  endDate: Date;
  totalDays: number;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  approvedBy?: Employee | string;
  approvalDate?: Date;
  rejectionReason?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Payroll {
  _id: string;
  employeeId: Employee | string;
  month: number;
  year: number;
  basicSalary: number;
  allowances: {
    hra: number;
    da: number;
    transport: number;
    medical: number;
    other: number;
  };
  deductions: {
    pf: number;
    tax: number;
    insurance: number;
    other: number;
  };
  grossSalary: number;
  netSalary: number;
  paymentDate?: Date;
  paymentStatus: 'Pending' | 'Processed' | 'Paid';
  paymentMethod?: 'Bank Transfer' | 'Cheque' | 'Cash';
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}


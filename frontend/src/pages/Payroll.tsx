import { FiDollarSign } from 'react-icons/fi';

const Payroll = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Payroll</h1>
          <p className="text-gray-600 mt-2">Manage employee payroll</p>
        </div>
        <button className="btn-primary flex items-center">
          <FiDollarSign className="mr-2" />
          Generate Payroll
        </button>
      </div>

      <div className="card">
        <div className="text-center py-12">
          <p className="text-gray-600">Payroll management interface</p>
        </div>
      </div>
    </div>
  );
};

export default Payroll;


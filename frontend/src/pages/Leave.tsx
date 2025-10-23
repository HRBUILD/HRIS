import { FiPlus } from 'react-icons/fi';

const Leave = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Leave Management</h1>
          <p className="text-gray-600 mt-2">Manage leave requests</p>
        </div>
        <button className="btn-primary flex items-center">
          <FiPlus className="mr-2" />
          Apply Leave
        </button>
      </div>

      <div className="card">
        <div className="text-center py-12">
          <p className="text-gray-600">Leave management interface</p>
        </div>
      </div>
    </div>
  );
};

export default Leave;


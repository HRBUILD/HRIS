import { FiPlus } from 'react-icons/fi';

const Departments = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Departments</h1>
          <p className="text-gray-600 mt-2">Manage organizational departments</p>
        </div>
        <button className="btn-primary flex items-center">
          <FiPlus className="mr-2" />
          Add Department
        </button>
      </div>

      <div className="card">
        <div className="text-center py-12">
          <p className="text-gray-600">Department management interface</p>
        </div>
      </div>
    </div>
  );
};

export default Departments;


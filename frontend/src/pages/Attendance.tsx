import { FiClock } from 'react-icons/fi';

const Attendance = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Attendance</h1>
          <p className="text-gray-600 mt-2">Track employee attendance</p>
        </div>
        <button className="btn-primary flex items-center">
          <FiClock className="mr-2" />
          Check In/Out
        </button>
      </div>

      <div className="card">
        <div className="text-center py-12">
          <p className="text-gray-600">Attendance tracking interface</p>
        </div>
      </div>
    </div>
  );
};

export default Attendance;


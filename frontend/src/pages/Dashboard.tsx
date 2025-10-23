import { FiUsers, FiBriefcase, FiClock, FiFileText } from 'react-icons/fi';

const Dashboard = () => {
  const stats = [
    {
      title: 'Total Employees',
      value: '248',
      icon: FiUsers,
      color: 'bg-blue-500',
      change: '+12%',
    },
    {
      title: 'Departments',
      value: '12',
      icon: FiBriefcase,
      color: 'bg-green-500',
      change: '+2',
    },
    {
      title: 'Present Today',
      value: '234',
      icon: FiClock,
      color: 'bg-purple-500',
      change: '94%',
    },
    {
      title: 'Pending Leaves',
      value: '18',
      icon: FiFileText,
      color: 'bg-orange-500',
      change: '-5',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-600 mt-2">Overview of your HR system</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 font-medium">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-800 mt-2">{stat.value}</p>
                <p className="text-sm text-green-600 mt-2">{stat.change} from last month</p>
              </div>
              <div className={`${stat.color} p-4 rounded-full`}>
                <stat.icon className="text-white" size={24} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Check-ins</h2>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b last:border-b-0">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                    <FiUsers className="text-primary-600" />
                  </div>
                  <div className="ml-3">
                    <p className="font-medium text-gray-800">Employee Name</p>
                    <p className="text-sm text-gray-500">Checked in at 9:00 AM</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Pending Leave Requests</h2>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="flex items-center justify-between py-3 border-b last:border-b-0">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                    <FiFileText className="text-orange-600" />
                  </div>
                  <div className="ml-3">
                    <p className="font-medium text-gray-800">Employee Name</p>
                    <p className="text-sm text-gray-500">Sick Leave - 2 days</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded-full">
                  Pending
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;


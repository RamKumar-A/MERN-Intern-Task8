import { useEffect, useState } from 'react';
import { FaRegClock, FaTasks } from 'react-icons/fa';
import { HiOutlineCalendarDays } from 'react-icons/hi2';
import { LuArrowRight, LuTarget } from 'react-icons/lu';
import CustomPieChart from '../components/CustomPieChart';
import taskApi from '../services/taskApi';
import CustomBarChart from '../components/CustomBarChart';
import { useNavigate } from 'react-router-dom';
import IconButton from '../components/IconButton';
import { HiMenu } from 'react-icons/hi';
import { useToggle } from '../hooks/useToggle';
import MobileSidebar from '../components/MobileSidebar';

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [pieChartData, setPieChartData] = useState([]);
  const [barChartData, setBarChartData] = useState();
  const sidebar = useToggle();

  const navigate = useNavigate();

  function prepareChartData(data) {
    const taskDistribution = data?.taskDistribution || null;
    const taskPriorityLevels = data?.taskPriorityLevels || null;
    //  console.log()
    const taskDistributionData = [
      { status: 'Pending', count: taskDistribution?.Pending || 0 },
      {
        status: 'Completed',
        count: taskDistribution?.Completed || 0,
      },
    ];

    setPieChartData(taskDistributionData);

    const PriorityLevelData = [
      { priority: 'Low', count: taskPriorityLevels?.Low || 0 },
      { priority: 'Medium', count: taskPriorityLevels?.Medium || 0 },
      { priority: 'High', count: taskPriorityLevels?.High || 0 },
    ];

    setBarChartData(PriorityLevelData);
  }

  async function getDashboardData() {
    try {
      const data = await taskApi.getDashboardData();
      if (data) {
        setDashboardData(data);
        prepareChartData(data?.charts || null);
      }
    } catch (err) {
      console.error('Error fetching users', err);
    }
  }

  useEffect(() => {
    getDashboardData();

    return () => {};
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function onSeeMore() {
    navigate('/all-tasks');
  }

  const COLORS = ['#8D51FF', '#7BCE00'];

  return (
    <div className="flex flex-col gap-4 w-full h-full">
      {/* Header */}
      <header className="flex items-center justify-between gap-3 px-4 py-3 bg-white backdrop-blur-sm border border-gray-100 shadow-sm rounded-2xl sticky top-0 z-20">
        <div className="lg:hidden">
          <IconButton aria-label="Menu" onClick={sidebar.onOpen}>
            <HiMenu size={22} />
          </IconButton>
        </div>
        <h1 className="text-lg sm:text-xl font-semibold text-gray-800 flex-1 text-center lg:text-left">
          Dashboard
        </h1>
      </header>

      {/* Stats Section */}

      <main className="flex-1 overflow-y-auto space-y-3">
        <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            icon={<FaTasks className="text-blue-600 text-xl" />}
            title="Total Tasks"
            value={dashboardData?.statistics.totalTasks}
          />
          <StatCard
            icon={<LuTarget className="text-green-600 text-xl" />}
            title="Completed"
            value={dashboardData?.statistics.completedTasks}
          />
          <StatCard
            icon={<FaRegClock className="text-amber-500 text-xl" />}
            title="Pending"
            value={dashboardData?.statistics.pendingTasks}
          />
          <StatCard
            icon={<HiOutlineCalendarDays className="text-red-500 text-xl" />}
            title="Overdue"
            value={dashboardData?.statistics.overdueTasks}
          />
        </section>

        {/* Progress Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 ">
          {/* Pie Chart */}
          <div className="bg-white p-6 rounded-2xl border-gray-200/50">
            <div className="flex items-center justify-between">
              <h5 className="font-medium">Task Distribution</h5>
            </div>
            <CustomPieChart data={pieChartData} colors={COLORS} />
          </div>

          {/* Bar Chart */}
          <div>
            <div className="bg-white p-6 rounded-2xl border-gray-200/50">
              <div className="flex items-center justify-between">
                <h5 className="font-medium">Task Priority Levels</h5>
              </div>
              <CustomBarChart data={barChartData} />
            </div>
          </div>
          <div className="md:col-span-2">
            <div className="bg-white p-6 rounded-2xl border-gray-200/50">
              <div className="flex items-center justify-between">
                <h5 className="font-medium">Recent Tasks</h5>
                <button
                  className="flex items-center gap-3 text-[12px] font-medium text-gray-700 hover:text-primary bg-gray-50 hover:bg-blue-50 px-4 py-1.5 rounded-lg border border-gray-200/50 cursor-pointer"
                  onClick={onSeeMore}
                >
                  See All <LuArrowRight />
                </button>
              </div>
              {/* <TaskListTable tableData={dashboardData?.recentTasks || []} /> */}
            </div>
          </div>
        </section>
      </main>
      <MobileSidebar isOpen={sidebar.isOpen} onClose={sidebar.onClose} />
    </div>
  );
};

const StatCard = ({ icon, title, value }) => (
  <div className="bg-white border border-blue-100 shadow-sm rounded-2xl p-4 flex items-center gap-3 hover:shadow-md transition-all">
    <div className="bg-blue-50 p-3 rounded-full">{icon}</div>
    <div>
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-xl font-semibold text-gray-800">{value}</p>
    </div>
  </div>
);

export default Dashboard;

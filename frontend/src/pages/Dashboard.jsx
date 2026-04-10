import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Activity, ShieldCheck, Heart, Users } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';

const data = [
  { name: 'Rescued', value: 400 },
  { name: 'Pending', value: 300 },
  { name: 'Adopted', value: 300 },
  { name: 'Critical', value: 200 },
];
const COLORS = ['#4f46e5', '#f59e0b', '#10b981', '#ef4444'];

const Dashboard = () => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const renderAdminDashboard = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card><CardContent className="p-6 flex items-center space-x-4"><Users className="w-8 h-8 text-primary"/><div className="text-2xl font-bold">1,245<div className="text-sm text-gray-500 font-normal">Total Users</div></div></CardContent></Card>
        <Card><CardContent className="p-6 flex items-center space-x-4"><Activity className="w-8 h-8 text-accent"/><div className="text-2xl font-bold">342<div className="text-sm text-gray-500 font-normal">Active Reports</div></div></CardContent></Card>
        <Card><CardContent className="p-6 flex items-center space-x-4"><ShieldCheck className="w-8 h-8 text-green-500"/><div className="text-2xl font-bold">48<div className="text-sm text-gray-500 font-normal">Verified Centers</div></div></CardContent></Card>
        <Card><CardContent className="p-6 flex items-center space-x-4"><Heart className="w-8 h-8 text-secondary"/><div className="text-2xl font-bold">850<div className="text-sm text-gray-500 font-normal">Adoptions</div></div></CardContent></Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Rescue Statistics" />
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={100} fill="#8884d8" paddingAngle={5} dataKey="value">
                  {data.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <RechartsTooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader title="Recent Verification Requests" />
          <CardContent>
            <div className="text-gray-500 text-sm">No pending requests at the moment.</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderUserDashboard = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="My Pet Reports" subtitle="Status of strays you reported" />
          <CardContent>
             <div className="flex justify-between items-center py-3 border-b border-gray-100">
               <div>
                 <p className="font-semibold text-gray-800">Brown Dog - Injured</p>
                 <p className="text-sm text-gray-500">Reported on 12 Mar, Raipur</p>
               </div>
               <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full font-medium">In Progress</span>
             </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader title="My Adoptions & Favorites" />
          <CardContent>
             <p className="text-gray-500 text-sm">You haven't requested any adoptions yet.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderCenterDashboard = () => (
    <div className="space-y-6">
       <div className="flex justify-between items-center">
         <h2 className="text-2xl font-bold">Rescue Center Hub</h2>
       </div>
       <Card>
         <CardHeader title="Current Animals Under Care" />
         <CardContent>
           <p className="text-gray-500 text-sm">List of pets currently housed at your center.</p>
         </CardContent>
       </Card>
    </div>
  );

  const renderVolunteerDashboard = () => (
    <div className="space-y-6">
       <Card className="bg-gradient-to-r from-primary to-indigo-600 text-white">
          <CardContent className="p-8">
            <h2 className="text-3xl font-bold mb-2">Hello, Hero!</h2>
            <p className="text-indigo-100">There are 3 urgent rescue cases near your location right now.</p>
            <button className="mt-4 bg-white text-primary px-6 py-2 rounded-lg font-bold shadow hover:bg-gray-50">View Nearby Cases</button>
          </CardContent>
       </Card>
       <Card>
         <CardHeader title="My Active Rescues" />
         <CardContent>
           <p className="text-gray-500 text-sm">You are currently handling 1 rescue operation.</p>
         </CardContent>
       </Card>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Welcome, {user.name}</h1>
        <p className="text-gray-600 capitalize">Dashboard View: {user.role}</p>
      </div>
      
      {user.role === 'admin' && renderAdminDashboard()}
      {user.role === 'user' && renderUserDashboard()}
      {user.role === 'center' && renderCenterDashboard()}
      {user.role === 'volunteer' && renderVolunteerDashboard()}
    </div>
  );
};

export default Dashboard;

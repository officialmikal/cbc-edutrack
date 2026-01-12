
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Student, Payment } from '../types';

interface DashboardProps {
  students: Student[];
  payments: Payment[];
}

const Dashboard: React.FC<DashboardProps> = ({ students, payments }) => {
  const totalStudents = students.length;
  const totalFeesCollected = payments.reduce((acc, p) => acc + p.amount, 0);
  
  const expectedFees = totalStudents * 18000;
  const outstandingBalance = Math.max(0, expectedFees - totalFeesCollected);

  const studentsByGrade = students.reduce((acc: any, s) => {
    acc[s.grade] = (acc[s.grade] || 0) + 1;
    return acc;
  }, {});

  const chartData = Object.entries(studentsByGrade).map(([grade, count]) => ({ grade, count }));

  const pieData = [
    { name: 'Collected', value: totalFeesCollected },
    { name: 'Pending', value: outstandingBalance },
  ];
  const COLORS = ['#10b981', '#f43f5e'];

  return (
    <div className="p-4 md:p-8 space-y-6 md:space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-800">Dashboard Overview</h1>
          <p className="text-slate-500">Welcome to ElimuSmart SMS</p>
        </div>
        <div className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full font-medium text-xs md:text-sm">
          Term 1, 2024
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {[
          { label: 'Total Learners', value: totalStudents, icon: '👥', color: 'blue' },
          { label: 'Fees Collected', value: `KES ${totalFeesCollected.toLocaleString()}`, icon: '💰', color: 'emerald' },
          { label: 'Pending Balance', value: `KES ${outstandingBalance.toLocaleString()}`, icon: '⏳', color: 'rose' },
          { label: 'Avg Performance', value: '72%', icon: '📈', color: 'amber' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4">
            <div className={`text-2xl md:text-3xl p-3 rounded-xl bg-${stat.color}-50 text-${stat.color}-600`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-slate-500 text-xs md:text-sm font-medium">{stat.label}</p>
              <p className="text-xl md:text-2xl font-bold text-slate-800">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        <div className="bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold mb-6 text-slate-800">Enrollment by Grade</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="grade" tick={{fontSize: 10}} />
                <YAxis tick={{fontSize: 10}} />
                <Tooltip cursor={{fill: '#f8fafc'}} />
                <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-4 md:p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold mb-6 text-slate-800">Fee Collection</h3>
          <div className="h-64 flex flex-col sm:flex-row items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex sm:flex-col justify-center gap-4 sm:gap-2 sm:ml-4 mt-4 sm:mt-0">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <span className="text-xs text-slate-600 whitespace-nowrap">Collected</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                <span className="text-xs text-slate-600 whitespace-nowrap">Pending</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-4 md:p-6 bg-slate-50/50 border-b border-slate-100">
          <h3 className="text-lg font-bold text-slate-800">Recent Transactions</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left min-w-[500px]">
            <thead>
              <tr className="border-b border-slate-100 text-slate-400 text-xs font-medium bg-slate-50/30 uppercase tracking-wider">
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {payments.slice(0, 5).map(payment => {
                const student = students.find(s => s.id === payment.studentId);
                return (
                  <tr key={payment.id} className="text-slate-600 hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-800">{student?.name || 'Unknown'}</td>
                    <td className="px-6 py-4 text-sm">{payment.date}</td>
                    <td className="px-6 py-4 font-bold text-emerald-600 whitespace-nowrap text-sm md:text-base">KES {payment.amount.toLocaleString()}</td>
                  </tr>
                );
              })}
              {payments.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-6 py-10 text-center text-slate-400 italic">No recent payments recorded.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

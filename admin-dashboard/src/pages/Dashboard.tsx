import { useEffect, useState } from 'react';
import { adminAPI } from '@/services/api';
import toast from 'react-hot-toast';
import { ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';

type Stats = {
  totalUsers: number;
  totalSavings: number;
  totalDeposits: number;
  totalWithdrawals: number;
  series: { date: string; deposits: number; withdrawals: number }[];
};

export default function Dashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await adminAPI.stats();
        setStats(data?.data || data);
      } catch (err: any) {
        toast.error(err.response?.data?.message || 'Failed to load stats');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">Dashboard</h2>
      {loading ? (
        <div className="text-sm text-slate-500">Loading stats...</div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <StatCard label="Total Users" value={stats?.totalUsers ?? 0} />
            <StatCard label="Total Savings" value={`$${(stats?.totalSavings ?? 0).toLocaleString()}`} />
            <StatCard label="Deposits" value={`$${(stats?.totalDeposits ?? 0).toLocaleString()}`} />
            <StatCard label="Withdrawals" value={`$${(stats?.totalWithdrawals ?? 0).toLocaleString()}`} />
          </div>

          <div className="bg-white border rounded p-4">
            <h3 className="font-medium mb-2">Transactions Trend</h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={stats?.series || []}>
                  <defs>
                    <linearGradient id="colorDep" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.6}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorWit" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.5}/>
                      <stop offset="95%" stopColor="#60a5fa" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="deposits" stroke="#3b82f6" fillOpacity={1} fill="url(#colorDep)" />
                  <Area type="monotone" dataKey="withdrawals" stroke="#60a5fa" fillOpacity={1} fill="url(#colorWit)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="border rounded p-4 bg-white">
      <div className="text-sm text-slate-500">{label}</div>
      <div className="text-2xl font-semibold mt-1">{value}</div>
    </div>
  );
}



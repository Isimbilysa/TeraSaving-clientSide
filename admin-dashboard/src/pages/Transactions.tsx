import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { adminAPI } from '@/services/api';

type Tx = {
  id: number;
  userEmail: string;
  type: 'DEPOSIT' | 'WITHDRAWAL';
  amount: number;
  createdAt: string;
};

export default function Transactions() {
  const [rows, setRows] = useState<Tx[]>([]);
  const [loading, setLoading] = useState(true);
  const [type, setType] = useState<string>('');
  const [q, setQ] = useState('');

  const load = async () => {
    try {
      const params: any = {};
      if (type) params.type = type;
      if (q) params.q = q;
      const { data } = await adminAPI.transactions(params);
      setRows(data?.data || data || []);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to load transactions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Transactions</h2>
        <div className="flex gap-2">
          <select value={type} onChange={(e)=>setType(e.target.value)} className="border rounded px-2 py-1 text-sm">
            <option value="">All Types</option>
            <option value="DEPOSIT">Deposit</option>
            <option value="WITHDRAWAL">Withdrawal</option>
          </select>
          <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search email..." className="border rounded px-2 py-1 text-sm" />
          <button onClick={load} className="px-3 py-1.5 bg-primary-600 text-white rounded text-sm">Filter</button>
        </div>
      </div>

      <div className="border rounded overflow-hidden">
        <table className="min-w-full text-sm">
          <thead className="bg-primary-50">
            <tr>
              <th className="text-left px-3 py-2">User</th>
              <th className="text-left px-3 py-2">Type</th>
              <th className="text-right px-3 py-2">Amount</th>
              <th className="text-left px-3 py-2">Date</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td className="px-3 py-4" colSpan={4}>Loading...</td></tr>
            ) : rows.length === 0 ? (
              <tr><td className="px-3 py-4" colSpan={4}>No transactions found</td></tr>
            ) : rows.map((t) => (
              <tr key={t.id} className="odd:bg-white even:bg-slate-50">
                <td className="px-3 py-2">{t.userEmail}</td>
                <td className="px-3 py-2">{t.type}</td>
                <td className="px-3 py-2 text-right">${t.amount.toLocaleString()}</td>
                <td className="px-3 py-2">{new Date(t.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}



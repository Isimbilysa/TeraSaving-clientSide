import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { adminAPI } from '@/services/api';

type Customer = {
  id: number;
  name: string;
  email: string;
  balance: number;
  isVerified?: boolean;
};

export default function Customers() {
  const [rows, setRows] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await adminAPI.customers();
        setRows(data?.data || data || []);
      } catch (err: any) {
        toast.error(err.response?.data?.message || 'Failed to load customers');
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Customers</h2>
      <div className="border rounded overflow-hidden">
        <table className="min-w-full text-sm">
          <thead className="bg-primary-50">
            <tr>
              <th className="text-left px-3 py-2">Name</th>
              <th className="text-left px-3 py-2">Email</th>
              <th className="text-right px-3 py-2">Balance</th>
              <th className="text-center px-3 py-2">Verified</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td className="px-3 py-4" colSpan={4}>Loading...</td></tr>
            ) : rows.length === 0 ? (
              <tr><td className="px-3 py-4" colSpan={4}>No customers</td></tr>
            ) : rows.map((c) => (
              <tr key={c.id} className="odd:bg-white even:bg-slate-50">
                <td className="px-3 py-2">{c.name}</td>
                <td className="px-3 py-2">{c.email}</td>
                <td className="px-3 py-2 text-right">${c.balance?.toLocaleString()}</td>
                <td className="px-3 py-2 text-center">
                  <span className={`px-2 py-1 rounded text-xs ${c.isVerified ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {c.isVerified ? 'Yes' : 'Pending'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}



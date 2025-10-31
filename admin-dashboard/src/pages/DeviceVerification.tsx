import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { adminAPI } from '@/services/api';

type Device = {
  id: string;
  userEmail: string;
  userName?: string;
  deviceId: string;
  createdAt: string;
};

export default function DeviceVerification() {
  const [rows, setRows] = useState<Device[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const { data } = await adminAPI.devicesPending();
      setRows(data?.data || data || []);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Failed to load devices');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const act = async (id: string, action: 'approve' | 'deny') => {
    try {
      if (action === 'approve') await adminAPI.approveDevice(id);
      else await adminAPI.denyDevice(id);
      toast.success(`Device ${action}d`);
      load();
    } catch (err: any) {
      toast.error(err.response?.data?.message || `Failed to ${action}`);
    }
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Device Verification</h2>
      <div className="border rounded overflow-hidden">
        <table className="min-w-full text-sm">
          <thead className="bg-primary-50">
            <tr>
              <th className="text-left px-3 py-2">User</th>
              <th className="text-left px-3 py-2">Email</th>
              <th className="text-left px-3 py-2">Device ID</th>
              <th className="text-left px-3 py-2">Requested</th>
              <th className="text-right px-3 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td className="px-3 py-4" colSpan={5}>Loading...</td></tr>
            ) : rows.length === 0 ? (
              <tr><td className="px-3 py-4" colSpan={5}>No pending devices</td></tr>
            ) : rows.map((d) => (
              <tr key={d.id} className="odd:bg-white even:bg-slate-50">
                <td className="px-3 py-2">{d.userName || '-'}</td>
                <td className="px-3 py-2">{d.userEmail}</td>
                <td className="px-3 py-2 font-mono text-xs">{d.deviceId}</td>
                <td className="px-3 py-2">{new Date(d.createdAt).toLocaleString()}</td>
                <td className="px-3 py-2 text-right space-x-2">
                  <button onClick={()=>act(d.id,'approve')} className="px-3 py-1 rounded bg-green-600 text-white text-xs">Approve</button>
                  <button onClick={()=>act(d.id,'deny')} className="px-3 py-1 rounded bg-red-600 text-white text-xs">Deny</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}



import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { adminAPI } from '@/services/api';
import { useAuthStore } from '@/store/auth';

export default function Login() {
  const navigate = useNavigate();
  const setToken = useAuthStore((s) => s.setToken);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await adminAPI.login(email, password);
      const token = data?.data?.token || data?.token;
      if (!token) throw new Error('Invalid response');
      setToken(token);
      toast.success('Welcome back');
      navigate('/', { replace: true });
    } catch (err: any) {
      toast.error(err.response?.data?.message || err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid place-items-center bg-primary-50">
      <form onSubmit={onSubmit} className="bg-white w-full max-w-md p-8 rounded-lg shadow border">
        <h1 className="text-2xl font-semibold text-primary-700 mb-6">TeraSave Admin</h1>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input value={email} onChange={(e)=>setEmail(e.target.value)} type="email" required className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-300" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input value={password} onChange={(e)=>setPassword(e.target.value)} type="password" required className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-300" />
          </div>
          <button disabled={loading} className="w-full bg-primary-600 hover:bg-primary-700 text-white rounded px-4 py-2 disabled:opacity-60">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </div>
      </form>
    </div>
  );
}



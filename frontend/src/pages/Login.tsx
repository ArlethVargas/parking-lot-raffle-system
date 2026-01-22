import { SetStateAction, useState } from 'react';
import { toast } from 'react-toastify';
import Button from '../atoms/Button';
import Input from '../atoms/Input';
import { login } from '../services/adminService';

interface User {
  id?: string;
  name?: string;
  role: 'admin' | 'resident';
}

type SetUser = React.Dispatch<React.SetStateAction<User | null>>;

interface LoginProps {
  setUser: SetUser;
}

export default function Login({ setUser }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await login(email, password);
      localStorage.setItem('token', res.data.token);
      setUser({
        id: res.data.id,
        name: res.data.name,
        role: res.data.role || 'admin',
      });
      toast.success('Logged in successfully');
    } catch (err) {
      toast.error('Login failed');
      setError('Login failed. Please check your credentials and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-cyan-900 flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="w-full max-w-lg relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-400 rounded-3xl shadow-2xl shadow-purple-500/50 mb-8 transform hover:rotate-6 transition-transform duration-300">
            <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h1 className="text-5xl font-black text-white mb-4 tracking-tight leading-tight">
            Parking Lot<br />Allocation
          </h1>
          <p className="text-xl text-purple-200 font-bold">Welcome back! Sign in to continue</p>
        </div>

        <div className="bg-white/95 backdrop-blur-xl rounded-3xl border-2 border-white/20 p-10 shadow-2xl shadow-black/40">
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Email"
              type="email"
              value={email}
              onChange={(
                e: { target: { value: SetStateAction<string>; }; },
              ) => setEmail(e.target.value)}
              placeholder="your.email@example.com"
              required
            />

            <Input
              label="Password"
              type="password"
              value={password}
              onChange={(
                e: { target: { value: SetStateAction<string>; }; },
              ) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />

            <Button type="submit" variant="primary" fullWidth size="lg" disabled={loading}>
              <span className="text-xl">{loading ? 'Signing in...' : 'Sign In'}</span>
            </Button>
          </form>
          {error
            && (
              <div className="mt-10 pt-8 border-t-2 border-gray-200">
                <p className="mt-4 text-red-600 font-semibold text-center">{error}</p>
              </div>
            )}
        </div>
      </div>
    </div>
  );
}

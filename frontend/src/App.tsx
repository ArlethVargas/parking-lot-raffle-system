import { useState } from 'react';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AdminDashboard from './pages/AdminDashboard';
import ResidentDashboard from './pages/ResidentDashboard';
import Login from './pages/Login';

interface User {
  id?: string;
  name?: string;
  role: 'admin' | 'resident';
}

function App() {
  const [user, setUser] = useState<User | null>(null);

  if (!user) {
    return <Login setUser={setUser} />;
  }

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    toast.info('Logged out successfully');
  };

  return (
    <div>
      {user.role === 'admin' ? (
        <AdminDashboard onLogout={handleLogout} />
      ) : (
        <ResidentDashboard onLogout={handleLogout} />
      )}
    </div>
  );
}

export default App;

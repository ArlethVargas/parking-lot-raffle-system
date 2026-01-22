import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { LogOut } from 'lucide-react';
import Button from '../atoms/Button';
import ResidentsSection from '../sections/ResidentsSection';
import ParkingSection from '../sections/ParkingSection';
import RaffleSection from '../sections/RaffleSection';
import {
  getResidents,
  deleteResident,
  getSpots,
  getRaffleHistory,
  registerResident,
  updateResident,
  runRaffle,
} from '../services/adminService';

interface AdminDashboardProps {
  onLogout: () => void;
}

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'residents' | 'parking' | 'raffle'>('residents');
  const [residents, setResidents] = useState<any[]>([]);

  const fetchData = async () => {
    try {
      const [r] = await Promise.all([
        getResidents(),
        getSpots(),
        getRaffleHistory(),
      ]);
      setResidents(r.data);
    } catch {
      toast.error('Failed to load dashboard data');
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-cyan-50">
      <header className="bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 shadow-2xl shadow-purple-500/30">
        <div className="max-w-7xl mx-auto px-8 py-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-black text-white tracking-tight mb-2">
              Admin Dashboard
            </h1>
            <p className="text-lg text-purple-100 font-bold">
              Manage parking allocation system
            </p>
          </div>
          <Button variant="secondary" size="md" onClick={onLogout}>
            <LogOut className="w-5 h-5 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <nav className="bg-white/80 backdrop-blur-xl border-b-2 border-purple-100 sticky top-0 z-20 shadow-lg">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex space-x-2">
            {[
              { key: 'residents', label: 'Resident Management' },
              { key: 'parking', label: 'Parking Spot Management' },
              { key: 'raffle', label: 'Raffle Control' },
            ].map((tab) => (
              <button
                type="button"
                key={tab.key}
                onClick={() => setActiveTab(tab.key as any)}
                className={`relative py-5 px-8 text-base font-black transition-all duration-300 ${activeTab === tab.key
                  ? 'text-purple-600'
                  : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                {tab.label}
                {activeTab === tab.key && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 to-blue-500 rounded-t-full" />
                )}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-8 py-12 space-y-8">
        {activeTab === 'residents' && (
          <ResidentsSection
            residents={residents}
            onDelete={async (id) => {
              try {
                await deleteResident(id);
                toast.success('Resident deleted');
                fetchData();
              } catch {
                toast.error('Failed to delete resident');
              }
            }}
            onSave={async (id, data) => {
              try {
                if (!id) {
                  await registerResident(data);
                  toast.success('Resident created');
                } else {
                  await updateResident(id, data);
                  toast.success('Resident updated');
                }
                fetchData();
              } catch {
                toast.error('Failed to save resident');
              }
            }}
          />
        )}
        {activeTab === 'parking' && <ParkingSection />}
        {activeTab === 'raffle' && (
          <RaffleSection
            onRunRaffle={async () => {
              try {
                const res = await runRaffle();
                if (!res.data.success) {
                  toast.info(res.data.message);
                  return;
                }
                toast.success('Raffle executed');
                fetchData();
              } catch (err: any) {
                toast.error(err.response?.data?.message || 'Failed to run raffle');
              }
            }}
          />
        )}
      </main>
    </div>
  );
}

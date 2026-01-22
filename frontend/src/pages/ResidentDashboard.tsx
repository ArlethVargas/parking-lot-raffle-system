import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import {
  CheckCircle,
  XCircle,
  LogOut,
  User,
  MapPin,
} from 'lucide-react';
import Button from '../atoms/Button';
import {
  getMyInfo,
  getResidentHistory,
  registerForRaffle,
  unregisterFromRaffle,
} from '../services/residentService';

interface ResidentDashboardProps {
  onLogout: () => void;
}

interface Resident {
  _id: string;
  name: string;
  unit?: string;
  registeredForRaffle?: boolean;
  assignedSpot?: {
    date: string | number | Date;
    spotNumber?: string;
    location?: string;
    unit?: string;
  };
}

interface RaffleHistory {
  spotId: any;
  spotNumber: any;
  residentId?: string;
  spotLocation?: string;
  unit?: string;
  result: boolean;
  _id: string;
  date: string;
}

export default function ResidentDashboard({ onLogout }: ResidentDashboardProps) {
  const [resident, setResident] = useState<Resident | null>(null);
  const [history, setHistory] = useState<RaffleHistory[]>([]);
  const [loading, setLoading] = useState(false);

  const loadHistory = async (residentId: string) => {
    try {
      const res = await getResidentHistory(residentId);
      setHistory(res.data.history);
      setResident((prev) => {
        if (!prev) return null;

        return {
          ...prev,
          registeredForRaffle:
            res.data.resident?.registeredForRaffle ?? prev.registeredForRaffle,
        };
      });
    } catch {
      toast.error('Failed to load history');
    }
  };

  const loadResident = async () => {
    try {
      const res = await getMyInfo();
      setResident(res.data);
      loadHistory(res.data._id);
    } catch {
      toast.error('Failed to load resident info');
    }
  };

  useEffect(() => {
    loadResident();
  }, []);

  const toggleRegistration = async () => {
    if (!resident) return;
    setLoading(true);
    try {
      if (resident.registeredForRaffle) {
        await unregisterFromRaffle();
        toast.info('You are now unregistered from the raffle');
      } else {
        await registerForRaffle();
        toast.success('Registered for the raffle');
      }
      loadResident();
    } catch {
      toast.error('Failed to update registration');
    } finally {
      setLoading(false);
    }
  };

  const currentAssignment = resident?.assignedSpot;
  const latestAssignment = history
    .filter((r) => r.result)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-cyan-50">
      <header className="bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 shadow-2xl shadow-purple-500/30">
        <div className="max-w-5xl mx-auto px-8 py-8 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border-2 border-white/30">
              <User className="w-8 h-8 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-4xl font-black text-white tracking-tight mb-1">
                Resident Portal
              </h1>
              <p className="text-lg text-purple-100 font-bold">
                {resident?.name} {resident?.unit && `• ${resident.unit}`}
              </p>
            </div>
          </div>
          <Button variant="secondary" size="md" onClick={onLogout}>
            <LogOut className="w-5 h-5 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-8 py-12 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl border-2 border-gray-200 p-8 shadow-2xl">
            <h2 className="text-2xl font-black text-gray-900 mb-6 tracking-tight flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-white" strokeWidth={2.5} />
              </div>
              Raffle Registration
            </h2>

            <div className="space-y-6">
              <div
                className={`p-6 rounded-2xl border-2 ${resident?.registeredForRaffle
                  ? 'bg-gradient-to-br from-emerald-50 to-green-50 border-emerald-300'
                  : 'bg-gray-50 border-gray-300'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-black text-gray-700 uppercase tracking-wider">
                    Current Status
                  </span>
                  {resident?.registeredForRaffle ? (
                    <CheckCircle className="w-8 h-8 text-emerald-600" strokeWidth={2.5} />
                  ) : (
                    <XCircle className="w-8 h-8 text-gray-400" strokeWidth={2.5} />
                  )}
                </div>
                <p className="text-3xl font-black">
                  {resident?.registeredForRaffle ? (
                    <span className="text-emerald-600">REGISTERED</span>
                  ) : (
                    <span className="text-gray-500">NOT REGISTERED</span>
                  )}
                </p>
              </div>

              <Button
                data-testid={resident?.registeredForRaffle ? 'raffle-button' : 'raffle-toggle-button'}
                fullWidth
                size="md"
                variant={resident?.registeredForRaffle ? 'secondary' : 'primary'}
                onClick={toggleRegistration}
                disabled={loading}
              >
                {resident?.registeredForRaffle
                  ? 'Unregister from Raffle'
                  : 'Register for Raffle'}
              </Button>
              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-5 border-2 border-blue-200">
                <p className="text-xs text-blue-900 font-bold leading-relaxed">
                  💡 The raffle runs quarterly.{' '}
                  Only registered residents are eligible for parking spot assignment.
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-3xl border-2 border-gray-200 p-8 shadow-2xl">
            <h2 className="text-2xl font-black text-gray-900 mb-6 tracking-tight flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                <MapPin className="w-6 h-6 text-white" strokeWidth={2.5} />
              </div>
              Current Assignment
            </h2>
            {currentAssignment && latestAssignment ? (
              <div className="bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500 rounded-2xl p-8 shadow-xl shadow-purple-500/30 text-white">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border-2 border-white/30 flex-shrink-0">
                    <span className="text-white font-black text-2xl">{latestAssignment.spotNumber}</span>
                  </div>
                  <div data-testid="current-assignment">
                    <p className="text-sm font-black uppercase tracking-wider opacity-90 mb-2">Your Spot</p>
                    <p className="font-black text-3xl mb-2">{latestAssignment.spotLocation}</p>
                    <p className="text-sm font-bold text-purple-100">
                      Assigned on {new Date(latestAssignment.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-12 bg-gray-50 rounded-2xl border-2 border-gray-200">
                <div className="w-16 h-16 bg-gray-200 rounded-2xl flex items-center justify-center mx-auto mb-5 border-2 border-gray-300">
                  <XCircle className="w-8 h-8 text-gray-400" strokeWidth={2.5} />
                </div>
                <p className="text-gray-700 font-black text-xl mb-3">No Spot Assigned</p>
                <p className="text-sm text-gray-600 font-bold">
                  Register for the next raffle to be eligible
                </p>
              </div>
            )}
          </div>
        </div>
        <div className="bg-white rounded-3xl border-2 border-gray-200 p-8 shadow-2xl">
          <h2 className="text-2xl font-black text-gray-900 mb-8 tracking-tight">Assignment History</h2>

          <div className="overflow-hidden rounded-2xl border-2 border-gray-200">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-gray-900 to-gray-800">
                <tr>
                  <th className="px-8 py-5 text-left text-xs font-black text-white uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-8 py-5 text-left text-xs font-black text-white uppercase tracking-wider">
                    Result
                  </th>
                  <th className="px-8 py-5 text-left text-xs font-black text-white uppercase tracking-wider">
                    Spot Number
                  </th>
                  <th className="px-8 py-5 text-left text-xs font-black text-white uppercase tracking-wider">
                    Location
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-gray-100">
                {history.map((item, index) => (
                  <tr key={index} className="hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50 transition-all duration-200">
                    <td className="px-8 py-6 text-base text-gray-900 font-bold">
                      {new Date(item.date).toLocaleDateString()}
                    </td>
                    <td className="px-8 py-6">
                      {item.result ? (
                        <span className="inline-flex px-5 py-2.5 text-sm font-black rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-lg shadow-emerald-500/30">
                          ASSIGNED
                        </span>
                      ) : (
                        <span className="inline-flex px-5 py-2.5 text-sm font-black rounded-xl bg-gradient-to-r from-gray-400 to-gray-500 text-white shadow-lg">
                          NOT ASSIGNED
                        </span>
                      )}
                    </td>
                    <td className="px-8 py-6">
                      {item.spotNumber ? (
                        <span className="inline-flex w-14 h-14 items-center justify-center bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl text-white font-black shadow-lg">
                          {item.spotNumber}
                        </span>
                      ) : (
                        <span className="text-gray-400 font-bold text-lg">—</span>
                      )}
                    </td>
                    <td className="px-8 py-6 whitespace-nowrap text-base text-gray-900 font-bold">{item.spotLocation}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

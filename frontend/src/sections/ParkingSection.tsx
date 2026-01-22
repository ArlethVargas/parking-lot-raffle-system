import { useState, useEffect } from 'react';
import {
  Plus,
  Edit,
  Trash2,
  MapPin,
} from 'lucide-react';
import { toast } from 'react-toastify';
import Button from '../atoms/Button';
import Modal from '../molecules/Modal';
import ParkingSpotForm from '../molecules/ParkingSpotForm';
import {
  getSpots,
  addSpot,
  updateSpot,
  deleteSpot,
} from '../services/spotService';
import ConfirmDangerModal from '../molecules/ConfirmDangerModal';

interface Spot {
  _id: string;
  spotNumber: string;
  location: string;
  isAvailable: boolean;
  assignedToName?: string;
  assignedTo?: {
    name: string;
  };
}

export default function ParkingSection() {
  const [spots, setSpots] = useState<Spot[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingSpot, setEditingSpot] = useState<Spot | null>(null);
  const [spotToDelete, setSpotToDelete] = useState<Spot | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchData = async () => {
    try {
      const res = await getSpots();
      setSpots(res.data);
    } catch {
      toast.error('Failed to load spots');
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreate = () => {
    setEditingSpot(null);
    setModalOpen(true);
  };

  const handleEdit = (spot: Spot) => {
    setEditingSpot(spot);
    setModalOpen(true);
  };

  const handleSave = async (data: { spotNumber: string; location: string }) => {
    try {
      if (editingSpot) {
        await updateSpot(editingSpot._id, data);
        toast.success('Spot updated');
      } else {
        await addSpot(data);
        toast.success('Spot created');
      }
      setModalOpen(false);
      fetchData();
    } catch {
      toast.error('Failed to save spot');
    }
  };

  const confirmDeleteSpot = async () => {
    if (!spotToDelete) return;
    try {
      setDeleting(true);
      await deleteSpot(spotToDelete._id);
      toast.success('Spot deleted');
      setSpotToDelete(null);
      fetchData();
    } catch {
      toast.error('Failed to delete spot');
    } finally {
      setDeleting(false);
    }
  };

  const assignedCount = spots.filter((s) => !s.isAvailable).length;
  const availableCount = spots.filter((s) => s.isAvailable).length;

  return (
    <div>
      <div className="flex items-start justify-between mb-10">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-500/40">
            <MapPin className="w-8 h-8 text-white" strokeWidth={2.5} />
          </div>
          <div>
            <h2 className="text-4xl font-black text-gray-900 tracking-tight mb-2">Parking Spots</h2>
            <p className="text-lg text-gray-600 font-bold">
              Manage parking spot inventory. Assignments via raffle only.
            </p>
          </div>
        </div>
        <Button variant="primary" size="md" onClick={handleCreate}>
          <Plus className="w-5 h-5 mr-2" strokeWidth={3} />
          Add Spot
        </Button>
      </div>
      <div className="grid grid-cols-3 gap-6 mb-10">
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-3xl p-6 shadow-xl shadow-purple-500/30 text-white">
          <p className="text-sm font-black uppercase tracking-wider opacity-90 mb-2">Total Spots</p>
          <p className="text-5xl font-black">{spots.length}</p>
        </div>
        <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-3xl p-6 shadow-xl shadow-emerald-500/30 text-white">
          <p className="text-sm font-black uppercase tracking-wider opacity-90 mb-2">Assigned</p>
          <p className="text-5xl font-black">{assignedCount}</p>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl p-6 shadow-xl shadow-orange-500/30 text-white">
          <p className="text-sm font-black uppercase tracking-wider opacity-90 mb-2">Available</p>
          <p className="text-5xl font-black">{availableCount}</p>
        </div>
      </div>
      <div className="bg-white rounded-3xl border-2 border-gray-200 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-gray-900 to-gray-800">
              <tr>
                <th className="px-8 py-5 text-left text-xs font-black text-white uppercase tracking-wider">Spot Number</th>
                <th className="px-8 py-5 text-left text-xs font-black text-white uppercase tracking-wider">Location</th>
                <th className="px-8 py-5 text-left text-xs font-black text-white uppercase tracking-wider">Status</th>
                <th className="px-8 py-5 text-left text-xs font-black text-white uppercase tracking-wider">Assigned To</th>
                <th className="px-8 py-5 text-right text-xs font-black text-white uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y-2 divide-gray-100">
              {spots.map((spot) => (
                <tr key={spot._id} className="hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50 transition-all duration-200">
                  <td className="px-8 py-6 whitespace-nowrap">
                    <span className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl text-white font-black text-base shadow-lg">
                      {spot.spotNumber}
                    </span>
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap text-base text-gray-900 font-bold">{spot.location}</td>
                  <td className="px-8 py-6 whitespace-nowrap">
                    {spot.isAvailable ? (
                      <span className="inline-flex px-5 py-2.5 text-sm font-black rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/30">
                        AVAILABLE
                      </span>
                    ) : (
                      <span className="inline-flex px-5 py-2.5 text-sm font-black rounded-xl bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-lg shadow-emerald-500/30">
                        ASSIGNED
                      </span>
                    )}
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap text-base text-gray-700 font-bold">
                    {spot.assignedTo?.name || '—'}
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        data-testid="edit-toggle-button"
                        type="button"
                        onClick={() => handleEdit(spot)}
                        className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:shadow-xl hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-110"
                      >
                        <Edit className="w-5 h-5" strokeWidth={2.5} />
                      </button>
                      <button
                        data-testid="delete-toggle-button"
                        type="button"
                        onClick={() => setSpotToDelete(spot)}
                        className="p-3 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white hover:shadow-xl transition-all"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingSpot ? 'Edit Parking Spot' : 'Add Parking Spot'}
      >
        <ParkingSpotForm
          initialData={editingSpot || undefined}
          onSave={handleSave}
          onCancel={() => setModalOpen(false)}
        />
      </Modal>
      <ConfirmDangerModal
        isOpen={!!spotToDelete}
        title="Delete Parking Spot"
        description={`Are you sure you want to delete spot ${spotToDelete?.spotNumber}? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        loading={deleting}
        onConfirm={confirmDeleteSpot}
        onClose={() => setSpotToDelete(null)}
      />
    </div>
  );
}

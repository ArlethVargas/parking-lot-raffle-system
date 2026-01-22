import { useState } from 'react';
import {
  Plus,
  Edit,
  Trash2,
  Users,
} from 'lucide-react';
import Button from '../atoms/Button';
import Modal from '../molecules/Modal';
import ResidentForm from '../molecules/ResidentForm';
import ConfirmDangerModal from '../molecules/ConfirmDangerModal';

interface Resident {
  assignedSpot?: any;
  registeredForRaffle?: boolean;
  user?: { username: string };
  _id: string;
  name: string;
  email: string;
  unit: string;
}

interface ResidentsSectionProps {
  residents: Resident[];
  onDelete: (id: string) => void;
  onSave: (id: string | null, data: Omit<Resident, '_id'>) => void;
}

export default function ResidentsSection({
  residents,
  onDelete,
  onSave,
}: ResidentsSectionProps) {
  const [editingResident, setEditingResident] = useState<Resident | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [residentToDelete, setResidentToDelete] = useState<Resident | null>(null);
  const [deleting, setDeleting] = useState(false);

  const handleCreate = () => {
    setEditingResident(null);
    setIsEditing(false);
    setIsModalOpen(true);
  };

  const handleEdit = (resident: Resident) => {
    setEditingResident(resident);
    setIsEditing(true);
    setIsModalOpen(true);
  };

  const confirmDeleteResident = async () => {
    if (!residentToDelete) return;
    setDeleting(true);
    await onDelete(residentToDelete._id);
    setDeleting(false);
    setResidentToDelete(null);
  };

  return (
    <div>
      <div className="flex items-start justify-between mb-10">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center shadow-xl shadow-purple-500/40">
            <Users className="w-8 h-8 text-white" strokeWidth={2.5} />
          </div>
          <div>
            <h2 className="text-4xl font-black text-gray-900 tracking-tight mb-2">Residents</h2>
            <p className="text-lg text-gray-600 font-bold">Manage resident accounts and information</p>
          </div>
        </div>
        <Button variant="primary" size="md" onClick={handleCreate}>
          <Plus className="w-5 h-5 mr-2" strokeWidth={3} />
          Add Resident
        </Button>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-10">
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-3xl p-6 shadow-xl shadow-purple-500/30 text-white">
          <p className="text-sm font-black uppercase tracking-wider opacity-90 mb-2">Total Residents</p>
          <p className="text-5xl font-black">{residents.length}</p>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl p-6 shadow-xl shadow-blue-500/30 text-white">
          <p className="text-sm font-black uppercase tracking-wider opacity-90 mb-2">Active Units</p>
          <p className="text-5xl font-black">{residents.length}</p>
        </div>
        <div className="bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-3xl p-6 shadow-xl shadow-cyan-500/30 text-white">
          <p className="text-sm font-black uppercase tracking-wider opacity-90 mb-2">Registered</p>
          <p className="text-5xl font-black">{residents.filter((r) => r.registeredForRaffle).length}</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border-2 border-gray-200 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-gray-900 to-gray-800">
              <tr>
                <th className="px-8 py-5 text-left text-xs font-black text-white uppercase tracking-wider">Name</th>
                <th className="px-8 py-5 text-left text-xs font-black text-white uppercase tracking-wider">Email</th>
                <th className="px-8 py-5 text-left text-xs font-black text-white uppercase tracking-wider">Unit</th>
                <th className="px-8 py-5 text-left text-xs font-black text-white uppercase tracking-wider">Spot</th>
                <th className="px-8 py-5 text-left text-xs font-black text-white uppercase tracking-wider">Registered</th>
                <th className="px-8 py-5 text-right text-xs font-black text-white uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y-2 divide-gray-100">
              {residents.map((r) => (
                <tr key={r._id} className="hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50 transition-all duration-200 group">
                  <td className="px-8 py-6 whitespace-nowrap">
                    <span className="text-base font-black text-gray-900">{r.name}</span>
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap text-base text-gray-600 font-bold">{r.user?.username || r.email}</td>
                  <td className="px-8 py-6 whitespace-nowrap">
                    <span className="inline-flex px-4 py-2 text-sm font-black rounded-xl bg-gradient-to-r from-purple-100 to-blue-100 text-purple-800 border-2 border-purple-200">
                      {r.unit}
                    </span>
                  </td>
                  <td className="px-8 py-6 whitespace-nowrap text-sm text-gray-600">{r.assignedSpot?.spotNumber ? `${r.assignedSpot?.spotNumber} - ${r.assignedSpot?.location}` : '-'}</td>
                  <td className="px-8 py-6 whitespace-nowrap text-sm text-gray-600">{r.registeredForRaffle ? 'Yes' : 'No'}</td>
                  <td className="px-8 py-6 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        aria-label={`Edit ${r.name}`}
                        type="button"
                        onClick={() => handleEdit(r)}
                        className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:shadow-xl hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-110"
                      >
                        <Edit className="w-5 h-5" strokeWidth={2.5} />
                      </button>
                      <button
                        aria-label={`Delete ${r.name}`}
                        data-testid="delete-resident-button"
                        type="button"
                        onClick={() => setResidentToDelete(r)}
                        className="p-3 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white hover:shadow-xl"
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
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingResident ? 'Edit Resident' : 'Add Resident'}
      >
        <ResidentForm
          initialData={editingResident}
          isEditing={isEditing}
          onSave={(data: Omit<Resident, '_id'>) => { onSave(editingResident?._id || null, data); setIsModalOpen(false); }}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
      <ConfirmDangerModal
        isOpen={!!residentToDelete}
        title="Delete Resident"
        description={`The resident "${residentToDelete?.name}" will be permanently removed.`}
        loading={deleting}
        confirmText="Delete"
        onClose={() => setResidentToDelete(null)}
        onConfirm={confirmDeleteResident}
      />
    </div>
  );
}

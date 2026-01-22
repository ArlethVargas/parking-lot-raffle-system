import { AlertTriangle } from 'lucide-react';
import Modal from './Modal';
import Button from '../atoms/Button';

interface ConfirmDangerModalProps {
  isOpen: boolean;
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  loading?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

export default function ConfirmDangerModal({
  isOpen,
  title,
  description,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  loading = false,
  onConfirm,
  onClose,
}: ConfirmDangerModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <div className="space-y-6">
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-300 rounded-2xl p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <p className="font-bold text-amber-800 leading-relaxed">
              {description}
            </p>
          </div>
        </div>

        <p className="text-gray-700 font-bold text-lg text-center">
          Are you absolutely sure you want to proceed?
        </p>

        <div className="grid grid-cols-2 gap-4 pt-4">
          <Button
            variant="secondary"
            onClick={onClose}
            disabled={loading}
          >
            {cancelText}
          </Button>
          <Button
            variant="primary"
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? 'Processing...' : confirmText}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

ConfirmDangerModal.defaultProps = {
  confirmText: 'Confirm',
  cancelText: 'Cancel',
  loading: false,
};

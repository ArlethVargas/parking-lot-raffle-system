import { useState } from 'react';
import Button from '../atoms/Button';
import Input from '../atoms/Input';

interface ParkingSpotFormProps {
  initialData?: {
    spotNumber: string;
    location: string;
  };
  onSave: (data: { spotNumber: string; location: string }) => void;
  onCancel: () => void;
}

export default function ParkingSpotForm({ initialData, onSave, onCancel }: ParkingSpotFormProps) {
  const [formData, setFormData] = useState({
    spotNumber: initialData?.spotNumber || '',
    location: initialData?.location || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input
        label="Spot Number"
        value={formData.spotNumber}
        onChange={(
          e: { target: { value: any; }; },
        ) => setFormData({ ...formData, spotNumber: e.target.value })}
        placeholder="01"
        required
      />

      <Input
        label="Location"
        value={formData.location}
        onChange={(
          e: { target: { value: any; }; },
        ) => setFormData({ ...formData, location: e.target.value })}
        placeholder="Level 1, Zone A"
        required
      />

      <div className="grid grid-cols-2 gap-4 pt-6">
        <Button type="button" variant="secondary" onClick={onCancel} size="md">
          Cancel
        </Button>
        <Button type="submit" variant="primary" size="md">
          Save
        </Button>
      </div>
    </form>
  );
}

ParkingSpotForm.defaultProps = {
  initialData: { spotNumber: '', location: '' },
};

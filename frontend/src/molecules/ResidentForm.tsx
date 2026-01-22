import { useState, useEffect } from 'react';
import Button from '../atoms/Button';
import Input from '../atoms/Input';

interface ResidentFormProps {
  initialData?: any;
  isEditing: boolean;
  onSave: (data: {
    name: string;
    email: string;
    unit: string;
    password?: string;
  }) => void;
  onCancel: () => void;
}

export default function ResidentForm({
  initialData,
  isEditing,
  onSave,
  onCancel,
}: ResidentFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    unit: '',
    password: '',
  });

  useEffect(() => {
    if (isEditing && initialData) {
      setFormData({
        name: initialData.name || '',
        email: initialData.user?.username || '',
        unit: initialData.unit || '',
        password: '',
      });
    } else {
      setFormData({
        name: '',
        email: '',
        unit: '',
        password: '',
      });
    }
  }, [isEditing, initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const payload = isEditing
      ? {
        name: formData.name,
        email: formData.email,
        unit: formData.unit,
      }
      : formData;

    onSave(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input
        label="Full Name"
        placeholder="John Doe"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        required
      />
      <Input
        label="Email"
        type="email"
        name="resident-email"
        autoComplete="off"
        placeholder="john.doe@example.com"
        value={formData.email}
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        required
      />
      <Input
        label="Unit Number"
        placeholder="A-204"
        value={formData.unit}
        onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
        required
      />
      {!isEditing && (
        <Input
          label="Password"
          type="password"
          name="resident-new-password"
          autoComplete="new-password"
          placeholder="••••••••"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          required
        />
      )}
      <div className="grid grid-cols-2 gap-4 pt-6">
        <Button
          type="button"
          variant="secondary"
          size="md"
          onClick={onCancel}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          variant="primary"
          size="md"
        >
          Save
        </Button>
      </div>
    </form>
  );
}

ResidentForm.defaultProps = {
  initialData: {},
};

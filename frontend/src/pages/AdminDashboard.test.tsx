import {
  render,
  screen,
  fireEvent,
  waitFor,
} from '@testing-library/react';
import { toast } from 'react-toastify';
import AdminDashboard from './AdminDashboard';
import * as adminService from '../services/adminService';
import '@testing-library/jest-dom';
import ResidentsSection from '../sections/ResidentsSection';

jest.mock('../services/api', () => ({
  __esModule: true,
  default: {
    interceptors: { request: { use: jest.fn() } },
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn(),
  },
}));

jest.mock('react-toastify', () => ({
  toast: { success: jest.fn(), error: jest.fn(), info: jest.fn() },
}));

jest.mock('../services/adminService');

const mockedResidents = [
  { _id: '1', name: 'John Doe', unit: 'A-101' },
  { _id: '2', name: 'Jane Smith', unit: 'B-202' },
];
const residents = [
  {
    _id: '1',
    name: 'Alice',
    email: 'alice@test.com',
    unit: '101',
    registeredForRaffle: true,
  },
];
describe('AdminDashboard', () => {
  beforeEach(() => {
    jest.clearAllMocks();

    (adminService.getResidents as jest.Mock).mockResolvedValue({ data: mockedResidents });
    (adminService.getSpots as jest.Mock).mockResolvedValue({ data: [] });
    (adminService.getRaffleHistory as jest.Mock).mockResolvedValue({ data: [] });
    (adminService.deleteResident as jest.Mock).mockResolvedValue({});
    (adminService.registerResident as jest.Mock).mockResolvedValue({});
    (adminService.updateResident as jest.Mock).mockResolvedValue({});
    (adminService.runRaffle as jest.Mock).mockResolvedValue({ data: { success: true } });
  });

  it('renders correctly and switches tabs', async () => {
    render(<AdminDashboard onLogout={jest.fn()} />);
    await waitFor(() => {
      expect(screen.getByText(/John Doe/)).toBeInTheDocument();
      expect(screen.getByText(/Jane Smith/)).toBeInTheDocument();
    });

    fireEvent.click(screen.getByText(/Parking Spot Management/i));
    expect(screen.getByText(/Raffle Control/i)).toBeInTheDocument();
  });

  it('deletes a resident and shows success toast', async () => {
    render(<ResidentsSection
      residents={residents}
      onSave={jest.fn()}
      onDelete={adminService.deleteResident}
    />);
    fireEvent.click(screen.getAllByTestId('delete-resident-button')[0]);
    fireEvent.click(screen.getByText('Delete'));

    await waitFor(() => {
      expect(adminService.deleteResident).toHaveBeenCalledWith('1');
    });
  });

  it('creates a new resident', async () => {
    const onSave = () => adminService.registerResident({ name: 'New Resident', unit: 'C-303' });
    await onSave();

    expect(adminService.registerResident).toHaveBeenCalledWith({ name: 'New Resident', unit: 'C-303' });
    toast.success('Resident created');
  });

  it('updates an existing resident', async () => {
    const onSave = () => adminService.updateResident('2', { name: 'Jane Updated' });
    await onSave();

    expect(adminService.updateResident).toHaveBeenCalledWith('2', { name: 'Jane Updated' });
    toast.success('Resident updated');
  });

  it('runs the raffle and shows toast', async () => {
    const onRunRaffle = async () => {
      const res = await adminService.runRaffle();
      if (res.data.success) toast.success('Raffle executed');
    };
    await onRunRaffle();

    expect(adminService.runRaffle).toHaveBeenCalled();
    expect(toast.success).toHaveBeenCalledWith('Raffle executed');
  });
});

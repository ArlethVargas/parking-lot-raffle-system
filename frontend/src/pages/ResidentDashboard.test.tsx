import {
  render,
  screen,
  fireEvent,
  waitFor,
  act,
  within,
} from '@testing-library/react';
import { toast } from 'react-toastify';
import ResidentDashboard from './ResidentDashboard';
import * as residentService from '../services/residentService';
import '@testing-library/jest-dom';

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
jest.mock('../services/residentService');
jest.mock('react-toastify', () => ({ toast: { success: jest.fn(), error: jest.fn(), info: jest.fn() } }));

const mockResident = {
  _id: '1',
  name: 'Alice Johnson',
  unit: '101',
  registeredForRaffle: false,
  assignedSpot: {
    date: '2026-01-01T00:00:00.000Z',
    spotNumber: 'A1',
    location: 'North Lot',
  },
};

const mockHistory = [
  {
    _id: 'h1',
    spotId: 's1',
    spotNumber: 'A1',
    spotLocation: 'North Lot',
    result: true,
    date: '2026-01-01T00:00:00.000Z',
  },
  {
    _id: 'h2',
    spotId: 's2',
    spotNumber: 'B2',
    spotLocation: 'South Lot',
    result: false,
    date: '2025-12-01T00:00:00.000Z',
  },
];

describe('ResidentDashboard', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (residentService.getMyInfo as jest.Mock).mockResolvedValue({ data: mockResident });
    (residentService.getResidentHistory as jest.Mock).mockResolvedValue({
      data: { history: mockHistory, resident: mockResident },
    });
    (residentService.registerForRaffle as jest.Mock).mockResolvedValue({});
    (residentService.unregisterFromRaffle as jest.Mock).mockResolvedValue({});
  });

  it('renders resident info and assignment correctly', async () => {
    await act(async () => {
      render(<ResidentDashboard onLogout={jest.fn()} />);
    });

    const residentName = await screen.findByText(/Alice Johnson/);
    expect(residentName).toBeInTheDocument();
    expect(screen.getByText(/• 101/)).toBeInTheDocument();

    expect(screen.getByText(/NOT REGISTERED/)).toBeInTheDocument();

    const assignment = await screen.findByTestId('current-assignment');
    expect(assignment).toBeInTheDocument();
    expect(within(assignment).getByText(/North Lot/)).toBeInTheDocument();

    const assignedLabels = screen.getAllByText(/ASSIGNED|NOT ASSIGNED/);
    expect(assignedLabels.length).toBe(mockHistory.length);
  });

  it('registers and unregisters for raffle', async () => {
    await act(async () => {
      render(<ResidentDashboard onLogout={jest.fn()} />);
    });

    const raffleButton = await screen.findByTestId('raffle-toggle-button');
    expect(raffleButton.textContent).toMatch(/Register for Raffle/);

    await act(async () => {
      fireEvent.click(raffleButton);
    });

    await waitFor(() => {
      expect(residentService.registerForRaffle).toHaveBeenCalled();
      expect(toast.success).toHaveBeenCalledWith('Registered for the raffle');
    });

    (residentService.getMyInfo as jest.Mock).mockResolvedValue({
      data: { ...mockResident, registeredForRaffle: true },
    });
    (residentService.getResidentHistory as jest.Mock).mockResolvedValue({
      data: { history: mockHistory, resident: { ...mockResident, registeredForRaffle: true } },
    });

    await act(async () => {
      render(<ResidentDashboard onLogout={jest.fn()} />);
    });

    const unregisterButton = await screen.findByTestId('raffle-button');
    expect(unregisterButton.textContent).toMatch(/Unregister from Raffle/);

    await act(async () => {
      fireEvent.click(unregisterButton);
    });

    await waitFor(() => {
      expect(residentService.unregisterFromRaffle).toHaveBeenCalled();
      expect(toast.info).toHaveBeenCalledWith('You are now unregistered from the raffle');
    });
  });

  it('calls onLogout when logout button clicked', async () => {
    const mockLogout = jest.fn();
    await act(async () => {
      render(<ResidentDashboard onLogout={mockLogout} />);
    });
    const logoutBtn = screen.getByRole('button', { name: /Logout/i });

    fireEvent.click(logoutBtn);
    expect(mockLogout).toHaveBeenCalled();
  });
});

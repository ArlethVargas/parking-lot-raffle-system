import {
  render,
  screen,
  fireEvent,
  waitFor,
} from '@testing-library/react';
import { AxiosResponse } from 'axios';
import ParkingSection from './ParkingSection';
import * as spotService from '../services/spotService';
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

jest.mock('react-toastify', () => ({ toast: { error: jest.fn(), success: jest.fn() } }));

describe('ParkingSection', () => {
  const mockSpots = [
    {
      _id: '1',
      spotNumber: '01',
      location: 'Level 1',
      isAvailable: true,
    },
    {
      _id: '2',
      spotNumber: '02',
      location: 'Level 2',
      isAvailable: false,
    },
  ];

  function mockAxiosResponse<T>(data: T): AxiosResponse<T> {
    return {
      data,
      status: 200,
      statusText: 'OK',
      headers: {},
      config: {} as any,
    };
  }

  beforeEach(() => {
    jest.spyOn(spotService, 'getSpots').mockResolvedValue(mockAxiosResponse(mockSpots));

    jest.spyOn(spotService, 'addSpot').mockResolvedValue(
      mockAxiosResponse({ message: 'Created' }),
    );
    jest.spyOn(spotService, 'updateSpot').mockResolvedValue(
      mockAxiosResponse({ message: 'Updated' }),
    );
    jest.spyOn(spotService, 'deleteSpot').mockResolvedValue(
      mockAxiosResponse({ message: 'Deleted' }),
    );
  });

  it('renders counters correctly', async () => {
    render(<ParkingSection />);
    await waitFor(() => {
      expect(screen.getByText('Total Spots').nextSibling?.textContent).toBe('2');
      expect(screen.getByText('Assigned').nextSibling?.textContent).toBe('1');
      expect(screen.getByText('Available').nextSibling?.textContent).toBe('1');
    });
  });

  it('opens Add Spot modal', async () => {
    render(<ParkingSection />);
    fireEvent.click(screen.getByText(/Add Spot/i));
    expect(await screen.findByText('Add Parking Spot')).toBeInTheDocument();
  });

  it('opens Edit Spot modal', async () => {
    render(<ParkingSection />);
    await waitFor(() => screen.getByText('01'));
    fireEvent.click(screen.getAllByTestId('edit-toggle-button')[0]);
    expect(await screen.findByText('Edit Parking Spot')).toBeInTheDocument();
  });

  it('triggers delete confirmation', async () => {
    render(<ParkingSection />);
    await waitFor(() => screen.getByText('01'));
    fireEvent.click(screen.getAllByTestId('delete-toggle-button')[0]);
    expect(await screen.findByText(/Delete Parking Spot/i)).toBeInTheDocument();
  });
});

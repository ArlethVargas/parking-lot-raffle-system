const { runRaffle } = require('../../src/services/raffleService');
const Resident = require('../../src/models/Resident');
const ParkingSpot = require('../../src/models/ParkingSpot');

jest.mock('../../src/models/Resident');
jest.mock('../../src/models/ParkingSpot');

describe('Raffle Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('should assign spots fairly with DB data', async () => {
    Resident.find.mockResolvedValue([{ _id: '1', name: 'Alice' }, { _id: '2', name: 'Bob' }]);
    ParkingSpot.find.mockResolvedValue([{ _id: '1', location: 'A1' }]);

    const result = await runRaffle();
    expect(result.success).toBe(true);
    expect(result.assignments).toHaveLength(1);
    expect(result.assignments[0].residentName).toBe('Alice');
  });

  test('should handle no spots available', async () => {
    Resident.find.mockResolvedValue([{ id: '2', name: 'Bob' }]);
    ParkingSpot.find.mockResolvedValue([]);

    const result = await runRaffle();
    expect(result.success).toBe(false);
    expect(result.message).toContain('No available parking spots');
  });

  test('should handle no residents', async () => {
    Resident.find.mockResolvedValue([]);
    ParkingSpot.find.mockResolvedValue([{ _id: '1', location: 'A1' }]);

    const result = await runRaffle();
    expect(result.success).toBe(false);
    expect(result.message).toContain('No residents');
  });
});

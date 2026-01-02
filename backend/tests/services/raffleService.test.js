const { runRaffle } = require('../../src/services/raffleService');

describe('Raffle Service', () => {
  test('should assign spots fairly', () => {
    const residents = [{ id: 1, name: 'A' }, { id: 2, name: 'B' }];
    const spots = [{ id: 1, location: 'S1' }];
    const result = runRaffle(residents, spots);
    expect(result.success).toBe(true);
    expect(result.assignments).toHaveLength(1);
    expect(result.assignments[0]).toHaveProperty('residentId');
  });

  test('should handle no spots', () => {
    const result = runRaffle([{ id: 1 }], []);
    expect(result.success).toBe(false);
    expect(result.message).toContain('No residents or spots available for raffle');
  });
});

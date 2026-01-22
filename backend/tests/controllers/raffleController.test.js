const request = require('supertest');
const jwt = require('jsonwebtoken');
const app = require('../../server');
const Raffle = require('../../src/models/Raffle');
const { runRaffle } = require('../../src/services/raffleService');
const User = require('../../src/models/User');
const db = require('../setupTests');

jest.mock('../../src/services/raffleService');

let token;

describe('Raffle API', () => {
  beforeAll(async () => {
    await db.connect();
  });

  beforeEach(async () => {
    const admin = await User.create({ username: 'testadmin', password: '123456', role: 'admin' });
    token = jwt.sign({ id: admin._id, role: admin.role }, 'secret');
  });

  afterEach(async () => {
    await db.clearDatabase();
  });

  afterAll(async () => {
    await db.closeDatabase();
  });

  test('trigger raffle successfully', async () => {
    runRaffle.mockResolvedValue({
      success: true,
      assignments: [{ resident: 'Test_Res', spot: 'TEST_A1' }],
      message: 'Raffle completed',
    });

    const res = await request(app)
      .post('/api/raffle/run')
      .set('Authorization', `Bearer ${token}`)
      .send({ force: true });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.assignments)).toBe(true);
  });

  test('get raffle history', async () => {
    await Raffle.create({ assignments: [{ resident: 'Test_Res', spot: 'TEST_A1' }], createdAt: new Date() });

    const res = await request(app)
      .get('/api/raffle/history')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });
});

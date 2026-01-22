const request = require('supertest');
const jwt = require('jsonwebtoken');
const app = require('../../server');
const Resident = require('../../src/models/Resident');
const User = require('../../src/models/User');
const db = require('../setupTests');

describe('Resident API', () => {
  let adminToken;
  let residentToken;
  let residentId;

  beforeAll(async () => {
    await db.connect();
  });

  beforeEach(async () => {
    const adminUser = await User.create({ username: 'testadmin', password: '123456', role: 'admin' });
    adminToken = jwt.sign({ id: adminUser._id, role: adminUser.role }, 'secret');

    const residentUser = await User.create({ username: 'test_resident', password: '123456', role: 'resident' });
    residentToken = jwt.sign({ id: residentUser._id, role: residentUser.role }, 'secret');

    const resident = await Resident.create({
      name: 'Test_Arleth',
      unit: '101',
      user: residentUser._id,
    });
    residentId = resident._id;
  });

  afterEach(async () => {
    await db.clearDatabase();
  });

  afterAll(async () => {
    await db.closeDatabase();
  });

  test('get all residents (admin)', async () => {
    const res = await request(app)
      .get('/api/residents')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('delete resident (admin)', async () => {
    const res = await request(app)
      .delete(`/api/residents/${residentId}`)
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Resident deleted and spots freed');
  });

  test('resident can get own info', async () => {
    const res = await request(app)
      .get('/api/residents/me')
      .set('Authorization', `Bearer ${residentToken}`);

    expect(res.statusCode).toBe(200);
  });
});

const request = require('supertest');
const jwt = require('jsonwebtoken');
const app = require('../../server');
const ParkingSpot = require('../../src/models/ParkingSpot');
const User = require('../../src/models/User');

const db = require('../setupTests');

let token;
let spotId;

describe('Parking Spot API', () => {
  beforeAll(async () => {
    await db.connect();
  });
  beforeEach(async () => {
    const admin = await User.create({ username: 'testadmin', password: '123456', role: 'admin' });
    token = jwt.sign({ id: admin._id, role: admin.role }, 'secret');
    const spot = await ParkingSpot.create({ spotNumber: 'TEST_A1', location: 'Level 1' });
    spotId = spot._id;
  });
  afterEach(async () => {
    await db.clearDatabase();
  });

  afterAll(async () => {
    await db.closeDatabase();
  });
  test('add a new spot', async () => {
    const res = await request(app)
      .post('/api/spots')
      .set('Authorization', `Bearer ${token}`)
      .send({ spotNumber: 'TEST_A1', location: 'Level 1' });

    expect(res.statusCode).toBe(201);
    expect(res.body.spot.spotNumber).toBe('TEST_A1');
    spotId = res.body.spot._id;
  });

  test('get all spots', async () => {
    const res = await request(app)
      .get('/api/spots')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('update a spot', async () => {
    const res = await request(app)
      .put(`/api/spots/${spotId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ spotNumber: 'TEST_A2', location: 'Level 2' });

    expect(res.statusCode).toBe(200);
    expect(res.body.spot.spotNumber).toBe('TEST_A2');
  });

  test('delete a spot', async () => {
    const res = await request(app)
      .delete(`/api/spots/${spotId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Spot deleted');
  });
});

const request = require('supertest');
const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');
const app = require('../../server');
const ParkingSpot = require('../../src/models/ParkingSpot');
const User = require('../../src/models/User');

let token;
let spotId;

describe('Parking Spot API', () => {
  beforeAll(async () => {
    await mongoose.connect(process.env.MONGO_URI);
    const admin = await User.findOne({ username: 'testadmin' })
      || await User.create({ username: 'testadmin', password: '123456', role: 'admin' });
    token = jwt.sign({ id: admin._id, role: admin.role }, process.env.JWT_SECRET || 'secret');
  });

  afterAll(async () => {
    await ParkingSpot.deleteMany({ spotNumber: /^TEST_/ });
    await mongoose.connection.close();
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

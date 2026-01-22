const request = require('supertest');
const jwt = require('jsonwebtoken');
const app = require('../../server');
const User = require('../../src/models/User');
const db = require('../setupTests');

let token;
const testUserIds = [];

describe('Auth API', () => {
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

  test('register a new user', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .set('Authorization', `Bearer ${token}`)
      .send({ username: 'test_user1', password: '123456', role: 'resident' });

    testUserIds.push(res.body.user?._id);

    expect(res.statusCode).toBe(201);
    expect(res.body.message).toBe('User registered');
  });

  test('login with correct credentials', async () => {
    await request(app)
      .post('/api/auth/register')
      .set('Authorization', `Bearer ${token}`)
      .send({ username: 'test_user2', password: '123456', role: 'resident' });

    const res = await request(app)
      .post('/api/auth/login')
      .send({ username: 'test_user2', password: '123456' });

    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
    expect(res.body.role).toBe('resident');
    testUserIds.push(res.body.user?._id);
  });
});

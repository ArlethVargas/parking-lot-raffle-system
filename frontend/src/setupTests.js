import '@testing-library/jest-dom';
import axios from 'axios';

jest.mock('axios');

beforeEach(() => {
  axios.get.mockResolvedValue({ data: [] });
  axios.post.mockResolvedValue({ data: { token: 'fake-token', role: 'admin' } });
});

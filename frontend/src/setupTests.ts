import '@testing-library/jest-dom';
import axios from 'axios';
import type { AxiosResponse } from 'axios';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

beforeEach(() => {
  mockedAxios.get.mockResolvedValue({ data: [] } as AxiosResponse);
  mockedAxios.post.mockResolvedValue({
    data: { token: 'fake-token', role: 'admin' },
  } as AxiosResponse);
});

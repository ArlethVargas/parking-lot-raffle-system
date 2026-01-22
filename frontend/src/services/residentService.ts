import api from './api';

export const getMyInfo = () => api.get('/residents/me');
export const getResidentHistory = (residentId: any) => api.get(`/residents/${residentId}/history`);
export const registerForRaffle = () => api.post('/residents/raffle/register');
export const unregisterFromRaffle = () => api.post('/residents/raffle/unregister');

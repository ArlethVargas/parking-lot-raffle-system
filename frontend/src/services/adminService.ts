import api from './api';

export const login = (username: string, password: string) => api.post('/auth/login', { username, password });
export const getResidents = () => api.get('/residents');
export const deleteResident = (id: any) => api.delete(`/residents/${id}`);
export const getSpots = () => api.get('/spots');
export const getRaffleHistory = () => api.get('/raffle/history');
export const registerResident = (data: any) => api.post('/residents/register', data);
export const updateResident = (id: string, data: any) => api.put(`/residents/${id}`, data);
export const runRaffle = () => api.post('/raffle/run');

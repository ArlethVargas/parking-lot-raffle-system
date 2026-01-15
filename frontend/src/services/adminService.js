import api from './api';

export const getResidents = () => api.get('/residents');
export const deleteResident = (id) => api.delete(`/residents/${id}`);
export const getSpots = () => api.get('/spots');
export const addSpot = (data) => api.post('/spots', data);
export const getRaffleHistory = () => api.get('/raffle/history');
export const runRaffle = () => api.post('/raffle/run');
export const login = (username, password) => api.post('/auth/login', { username, password });
export const getResidentHistory = (residentId) => api.get(`/residents/${residentId}/history`);
export const registerResident = (name) => api.post('/residents/register', { name });

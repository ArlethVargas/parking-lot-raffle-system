import api from './api';

export const getSpots = () => api.get('/spots');
export const addSpot = (data: { spotNumber: string; location: string }) => api.post('/spots', data);
export const updateSpot = (id: string, data: { spotNumber: string; location: string }) => api.put(`/spots/${id}`, data);
export const deleteSpot = (id: string) => api.delete(`/spots/${id}`);

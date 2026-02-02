import axios from 'axios';
import type { Viaje } from '../types/Viaje';

const api = axios.create({
  baseURL: 'http://localhost:3001/api'
});

export const getViajes = () => api.get<Viaje[]>('/viajes');

import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { API_URL } from '../config';

export const TOKEN_KEY = 'auth_token';

export const api = axios.create({
  baseURL: API_URL,
  headers: { Accept: 'application/json' },
});

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export type User = {
  id: number;
  name: string;
  email: string;
  contact: string | null;
  is_admin: boolean;
};

export type Listing = {
  id: number;
  user_id: number;
  type: 'image' | 'video';
  title: string | null;
  description: string | null;
  contact: string;
  media_path: string;
  media_url?: string | null;
  price: string | null;
  location: string | null;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
  user?: { id: number; name: string; contact: string | null };
};

export type Package = {
  id: number;
  name: string;
  description: string | null;
  price: string;
  listing_limit: number;
  duration_days: number;
};

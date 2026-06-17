import Constants from 'expo-constants';
import { Platform } from 'react-native';

/**
 * Resolve the backend base URL.
 *
 * - On a physical device / Android emulator running through Expo, we derive the
 *   host from the Metro bundler URI so it points at your computer's LAN IP.
 * - On web it falls back to localhost.
 *
 * You can override everything by setting EXPO_PUBLIC_API_URL in a `.env` file,
 * e.g. EXPO_PUBLIC_API_URL=http://192.168.1.10:8000
 */
function resolveBaseUrl(): string {
  const override = process.env.EXPO_PUBLIC_API_URL;
  if (override) {
    return override.replace(/\/$/, '');
  }

  const hostUri = Constants.expoConfig?.hostUri ?? Constants.expoGoConfig?.debuggerHost;
  if (hostUri) {
    const host = hostUri.split(':')[0];
    return `http://${host}:8000`;
  }

  if (Platform.OS === 'android') {
    // Android emulator maps the host machine to 10.0.2.2
    return 'http://10.0.2.2:8000';
  }

  return 'http://localhost:8000';
}

export const BASE_URL = resolveBaseUrl();
export const API_URL = `${BASE_URL}/api`;

export function mediaUrl(path?: string | null): string | undefined {
  if (!path) return undefined;
  if (path.startsWith('http')) return path;
  return `${BASE_URL}/storage/${path}`;
}

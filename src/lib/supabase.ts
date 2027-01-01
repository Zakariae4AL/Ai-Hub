import 'react-native-get-random-values';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import * as aesjs from 'aes-js';
import * as SecureStore from 'expo-secure-store';
import { AppState, Platform } from 'react-native';

const cipher = (key: Uint8Array) => new aesjs.ModeOfOperation.ctr(key, new aesjs.Counter(1));

const secureStorage = {
  async getItem(name: string) {
    const data = await AsyncStorage.getItem(name);
    const key = await SecureStore.getItemAsync(name);
    if (!data || !key) return null;
    const bytes = cipher(aesjs.utils.hex.toBytes(key)).decrypt(aesjs.utils.hex.toBytes(data));
    return aesjs.utils.utf8.fromBytes(bytes);
  },
  async setItem(name: string, value: string) {
    const key = crypto.getRandomValues(new Uint8Array(32));
    const data = cipher(key).encrypt(aesjs.utils.utf8.toBytes(value));
    await SecureStore.setItemAsync(name, aesjs.utils.hex.fromBytes(key));
    await AsyncStorage.setItem(name, aesjs.utils.hex.fromBytes(data));
  },
  async removeItem(name: string) {
    await AsyncStorage.removeItem(name);
    await SecureStore.deleteItemAsync(name);
  },
};

const isWeb = Platform.OS === 'web';

export const supabase = createClient(
  process.env.EXPO_PUBLIC_SUPABASE_URL!,
  process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  {
    auth: {
      storage: isWeb ? undefined : secureStorage,
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: isWeb,
    },
  },
);

if (!isWeb) {
  AppState.addEventListener('change', (state) => {
    if (state === 'active') supabase.auth.startAutoRefresh();
    else supabase.auth.stopAutoRefresh();
  });
}
import { TOKEN_KEYS } from "@/constants/constants";
import AsyncStorage from "@react-native-async-storage/async-storage";

// hàm hỗ trợ
export const getAccessToken = async () => {
  return await AsyncStorage.getItem(TOKEN_KEYS.access);
};

export const getRefreshToken = async () => {
  return await AsyncStorage.getItem(TOKEN_KEYS.refresh);
};

export const saveTokens = async (access: string, refresh?: string) => {
  await AsyncStorage.setItem(TOKEN_KEYS.access, access);
  if (refresh) await AsyncStorage.setItem(TOKEN_KEYS.refresh, refresh);
};

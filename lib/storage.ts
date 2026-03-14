import AsyncStorage from "@react-native-async-storage/async-storage";

export const STORAGE_KEYS = {
  NOTIFICATIONS: "notifications",
  THEME: "theme", // <-- for Dark Mode
};

export const set = async (key: string, value: any) => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error("Error saving to storage:", e);
  }
};

export const get = async (key: string) => {
  try {
    const value = await AsyncStorage.getItem(key);
    return value != null ? JSON.parse(value) : null;
  } catch (e) {
    console.error("Error getting from storage:", e);
    return null;
  }
};
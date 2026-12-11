import { Platform } from "react-native";

const isWeb =
  Platform.OS === "web" &&
  typeof window !== "undefined" &&
  typeof localStorage !== "undefined";

// cookie functions
const setCookie = (key: string, value: string) => {
  if (typeof document !== "undefined") {
    document.cookie = `${key}=${value}; Path=/; SameSite=Lax;`;
  }
};

const getCookie = (key: string): string | null => {
  if (typeof document !== "undefined") {
    const match = document.cookie.match(new RegExp(`(^| )${key}=([^;]+)`));
    return match ? match[2] : null;
  }
  return null;
};

const removeCookie = (key: string) => {
  if (typeof document !== "undefined") {
    document.cookie = `${key}=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT;`;
  }
};

const storageUtil = {
  setItem: async (key: string, value: string): Promise<void> => {
    try {
      if (isWeb) {
        localStorage.setItem(key, value);
        setCookie(key, value);
      } else {
        const SecureStore = await import("expo-secure-store");
        await SecureStore.setItemAsync(key, value);
      }
    } catch (error) {
      console.warn("setItem error:", error);
    }
  },

  getItem: async (key: string): Promise<string | null> => {
    try {
      if (isWeb) {
        return localStorage.getItem(key) || getCookie(key);
      } else {
        const SecureStore = await import("expo-secure-store");
        return await SecureStore.getItemAsync(key);
      }
    } catch (error) {
      console.warn("getItem error:", error);
      return null;
    }
  },

  removeItem: async (key: string): Promise<void> => {
    try {
      if (isWeb) {
        localStorage.removeItem(key);
        removeCookie(key);
      } else {
        const SecureStore = await import("expo-secure-store");
        await SecureStore.deleteItemAsync(key);
      }
    } catch (error) {
      console.warn("removeItem error:", error);
    }
  }
};

export default storageUtil;

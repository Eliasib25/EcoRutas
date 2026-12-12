import * as SecureStore from "expo-secure-store";
import { Alert } from "react-native";

export class SecureStorageAdapter {
  static async setItem(key: string, value: string) {
    try {
      await SecureStore.setItemAsync(key, value);
    } catch (error) {
      Alert.alert("Error", "No se pudo guardar la sesion");
    }
  }

  static async getItem(key: string) {
    try {
      return await SecureStore.getItemAsync(key);
    } catch (error) {
      Alert.alert("Error", "No se pudo leer la sesion");
      return null;
    }
  }

  static async deleteItem(key: string) {
    try {
      await SecureStore.deleteItemAsync(key);
    } catch (error) {
      Alert.alert("Error", "No se pudo borrar la sesion");
    }
  }

  static async setObject(key: string, value: unknown) {
    await SecureStorageAdapter.setItem(key, JSON.stringify(value));
  }

  static async getObject<T>(key: string): Promise<T | null> {
    const rawValue = await SecureStorageAdapter.getItem(key);
    if (!rawValue) return null;

    try {
      return JSON.parse(rawValue) as T;
    } catch (error) {
      return null;
    }
  }
}

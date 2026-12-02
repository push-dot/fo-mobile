import * as SecureStore from 'expo-secure-store'

export const readSecure = (key: string) => SecureStore.getItemAsync(key)

export const writeSecure = (key: string, value: string) => SecureStore.setItemAsync(key, value)

export const deleteSecure = (key: string) => SecureStore.deleteItemAsync(key)

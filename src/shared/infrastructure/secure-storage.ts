import * as SecureStore from 'expo-secure-store'

export const readSecure = (key: string) => SecureStore.getItemAsync(key)

export const writeSecure = (key: string, value: string) => SecureStore.setItemAsync(key, value)

export const deleteSecure = (key: string) => SecureStore.deleteItemAsync(key)

export const readSecureNow = (key: string) => {
  try {
    return SecureStore.getItem(key)
  } catch {
    return null
  }
}

export const writeSecureNow = (key: string, value: string) => SecureStore.setItem(key, value)

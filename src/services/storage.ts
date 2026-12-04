import AsyncStorage from '@react-native-async-storage/async-storage';
import { ShoppingItem } from '../types/shoppingList'; 

const STORAGE_KEY = '@shopping\_list\_items';

//Saves the shopping list items array to device storage as JSON string
export const saveItems = async (items: ShoppingItem[]): Promise<void> => {
  try {
    const jsonValue = JSON.stringify(items);
    await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
  } catch (error) {
    console.error('Error saving items to AsyncStorage:', error);
  }
};

//Retrieves the shopping list items array from device storage
export const loadItems = async (): Promise<ShoppingItem[]> => {
  try {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.error('Error loading items from AsyncStorage:', error);
    return [];
  }
};

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ShoppingItem, ShoppingListState } from '../types/shoppingList';

const initialState: ShoppingListState = {
  items: [],
  error: null,
};

export const shoppingSlice = createSlice({
  name: 'shoppingList',
  initialState,
  reducers: {
    // Action to populate initial items (e.g. loaded from storage)
    setItems: (
      state,
      action: PayloadAction<{ name: string; quantity: number }>
    ) => {
      const newItem: ShoppingItem = {
        id: Date.now().toString(),
        name: action.payload.name,
        quantity: action.payload.quantity,
        isPurchased: false,
      };
      state.items.push(newItem);
    },

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ShoppingItem, ShoppingListState } from '../types/shoppingList';

const initialState: ShoppingListState = {
  items: [],
  error: null,
};

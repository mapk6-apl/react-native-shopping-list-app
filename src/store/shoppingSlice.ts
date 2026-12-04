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
        setItems: (state, action: PayloadAction<ShoppingItem[]>) => {
            state.items = action.payload;
        },

        // Action to add a new item
        addItem: (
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

        // Action to edit item name and quantity
        editItem: (
            state,
            action: PayloadAction<{ id: string; name: string; quantity: number }>
        ) => {
            const { id, name, quantity } = action.payload;
            const item = state.items.find((i) => i.id === id);
            if (item) {
                item.name = name;
                item.quantity = quantity;
            }
        },

        // Action to toggle item purchase checkbox
        togglePurchased: (state, action: PayloadAction<string>) => {
            const item = state.items.find((i) => i.id === action.payload);
            if (item) {
                item.isPurchased = !item.isPurchased;
            }
        },
        // Action to delete an item
        deleteItem: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter((i) => i.id !== action.payload);
        },

        // Action to clear or set error feedback
        setError: (state, action: PayloadAction<string | null>) => {
            state.error = action.payload;
        },
    },
});

export const {
    setItems,
    addItem,
    editItem,
    togglePurchased,
    deleteItem,
    setError,
} = shoppingSlice.actions;

export default shoppingSlice.reducer;

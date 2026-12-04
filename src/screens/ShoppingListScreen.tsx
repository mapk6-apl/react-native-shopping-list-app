import React from 'react';
import { SafeAreaView, View, Text, FlatList, StyleSheet, StatusBar, } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store/store';
import { addItem, editItem, deleteItem, togglePurchased, } from '../store/shoppingSlice';
import { ItemInput } from '../components/ItemInput';
import { ItemRow } from '../components/ItemRow';

export const ShoppingListScreen: React.FC = () => {
    // Extract items array from global Redux state
    const items = useSelector((state: RootState) => state.shoppingList.items);
    const dispatch = useDispatch();

    const handleAddItem = (name: string, quantity: number) => {
        dispatch(addItem({ name, quantity }));
    };

    const handleEditItem = (id: string, name: string, quantity: number) => {
        dispatch(editItem({ id, name, quantity }));
    };

    const handleDeleteItem = (id: string) => {
        dispatch(deleteItem(id));
    };

    const handleTogglePurchased = (id: string) => {
        dispatch(togglePurchased(id));
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" />
            <View style={styles.container}>
                <Text style={styles.headerTitle}>Shopping List</Text>

                {/* Input Form for adding items */}
                <ItemInput onAddItem={handleAddItem} />

                {/* Shopping List Items */}
                {items.length === 0 ? (
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>
                            Your shopping list is empty. Add an item above!
                        </Text>
                    </View>
                ) : (
                    <FlatList
                        data={items}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => (
                            <ItemRow
                                item={item}
                                onTogglePurchased={handleTogglePurchased}
                                onDeleteItem={handleDeleteItem}
                                onEditItem={handleEditItem}
                            />
                        )}
                        contentContainerStyle={styles.listContent}
                    />
                )}
            </View>
        </SafeAreaView>
    );
};


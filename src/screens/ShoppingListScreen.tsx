import React, { useEffect, useRef } from 'react';
import { SafeAreaView, View, Text, FlatList, StyleSheet, StatusBar, } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store/store';
import { setItems, addItem, editItem, deleteItem, togglePurchased, } from '../store/shoppingSlice';
import { ItemInput } from '../components/ItemInput';
import { ItemRow } from '../components/ItemRow';
import { saveItems, loadItems } from '../services/storage';

export const ShoppingListScreen: React.FC = () => {
    // Extract items array from global Redux state
    const items = useSelector((state: RootState) => state.shoppingList.items);
    const dispatch = useDispatch();
    const isInitialMount = useRef(true);

    // 1. Load saved items from AsyncStorage on app startup
    useEffect(() => {
        const fetchStoredItems = async () => {
            const storedItems = await loadItems();
            if (storedItems.length > 0) {
                dispatch(setItems(storedItems));
            }
        };

        fetchStoredItems();
    }, [dispatch]);

    // 2. Auto-save items to AsyncStorage whenever state updates
    useEffect(() => {
        // Skip saving on initial render to prevent overwriting stored data with empty array
        if (isInitialMount.current) {
            isInitialMount.current = false;
            return;
        }

        saveItems(items);
    }, [items]);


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

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#f5f5f7',
    },
    container: {
        flex: 1,
        padding: 16,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1c1c1e',
        marginBottom: 16,
        textAlign: 'center',
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 16,
        color: '#8e8e93',
        textAlign: 'center',
    },
    listContent: {
        paddingBottom: 16,
    },
});



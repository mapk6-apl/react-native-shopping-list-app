import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, } from 'react-native';
import { ShoppingItem } from '../types/shoppingList';

interface ItemRowProps {
    item: ShoppingItem;
    onTogglePurchased: (id: string) => void;
    onDeleteItem: (id: string) => void;
    onEditItem: (id: string, newName: string, newQuantity: number) => void;
}

export const ItemRow: React.FC<ItemRowProps> = ({
    item,
    onTogglePurchased,
    onDeleteItem,
    onEditItem,
}) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editName, setEditName] = useState(item.name);
    const [editQuantity, setEditQuantity] = useState(item.quantity.toString());

    const handleSaveEdit = () => {
        const trimmedName = editName.trim();
        const parsedQuantity = parseInt(editQuantity, 10);

        if (trimmedName && !isNaN(parsedQuantity) && parsedQuantity > 0) {
            onEditItem(item.id, trimmedName, parsedQuantity);
            setIsEditing(false);
        }
    };

    const handleCancelEdit = () => {
        setEditName(item.name);
        setEditQuantity(item.quantity.toString());
        setIsEditing(false);
    };

    return (
        <View style={[styles.row, item.isPurchased && styles.purchasedRow]}>
            {/* Checkbox Toggle */}
            <TouchableOpacity
                style={styles.checkbox}
                onPress={() => onTogglePurchased(item.id)}
            >
                <Text style={styles.checkboxText}>{item.isPurchased ? '✓' : ''}</Text>
            </TouchableOpacity>

            {isEditing ? (
                /* Edit Mode */
                <View style={styles.editContainer}>
                    <TextInput
                        style={[styles.input, styles.flexInput]}
                        value={editName}
                        onChangeText={setEditName}
                    />
                    <TextInput
                        style={[styles.input, styles.qtyInput]}
                        value={editQuantity}
                        onChangeText={setEditQuantity}
                        keyboardType="numeric"
                    />
                    <TouchableOpacity style={styles.saveBtn} onPress={handleSaveEdit}>
                        <Text style={styles.btnText}>Save</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.cancelBtn} onPress={handleCancelEdit}>
                        <Text style={styles.btnText}>✕</Text>
                    </TouchableOpacity>
                </View>
            ) : (
                /* Normal Display Mode */
                <View style={styles.infoContainer}>
                    <Text
                        style={[
                            styles.itemText,
                            item.isPurchased && styles.purchasedText,
                        ]}
                    >
                        {item.name} ({item.quantity})
                    </Text>

                    <View style={styles.actions}>
                        <TouchableOpacity
                            style={styles.editBtn}
                            onPress={() => setIsEditing(true)}
                        >
                            <Text style={styles.btnText}>Edit</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.deleteBtn}
                            onPress={() => onDeleteItem(item.id)}
                        >
                            <Text style={styles.btnText}>Delete</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            )}
        </View>
    );
}
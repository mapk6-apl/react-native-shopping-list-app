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

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#eee',
  },
  purchasedRow: {
    backgroundColor: '#f8f8f8',
    opacity: 0.7,
  },
  checkbox: {
    width: 26,
    height: 26,
    borderWidth: 2,
    borderColor: '#007AFF',
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  checkboxText: {
    color: '#007AFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  infoContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  editContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  itemText: {
    fontSize: 16,
    color: '#333',
  },
  purchasedText: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    fontSize: 14,
  },
  flexInput: {
    flex: 2,
  },
  qtyInput: {
    width: 45,
    textAlign: 'center',
  },
  editBtn: {
    backgroundColor: '#FF9500',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  deleteBtn: {
    backgroundColor: '#FF3B30',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  saveBtn: {
    backgroundColor: '#34C759',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  cancelBtn: {
    backgroundColor: '#8E8E93',
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 6,
  },
  btnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 13,
  },
});
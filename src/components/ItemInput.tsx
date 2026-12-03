import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Alert, } from 'react-native';

interface ItemInputProps {
    onAddItem: (name: string, quantity: number) => void;
}

export const ItemInput: React.FC<ItemInputProps> = ({ onAddItem }) => {
    const [name, setName] = useState('');
    const [quantity, setQuantity] = useState('1');

    const handleAdd = () => {
        const trimmedName = name.trim();
        const parsedQuantity = parseInt(quantity, 10);

        // Basic Validation
        if (!trimmedName) {
            Alert.alert('Invalid Input', 'Please enter an item name.');
            return;
        }

        if (isNaN(parsedQuantity) || parsedQuantity <= 0) {
            Alert.alert('Invalid Input', 'Please enter a valid quantity (1 or more).');
            return;
        }

        // Call parent handler and reset local inputs
        onAddItem(trimmedName, parsedQuantity);
        setName('');
        setQuantity('1');
    };

    return (
        <View style={styles.container}>
            <TextInput
                style={[styles.input, styles.nameInput]}
                placeholder="Item name (e.g. Milk)"
                value={name}
                onChangeText={setName}
            />
            <TextInput
                style={[styles.input, styles.quantityInput]}
                placeholder="Qty"
                value={quantity}
                onChangeText={setQuantity}
                keyboardType="numeric"
            />
            <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
                <Text style={styles.buttonText}>Add</Text>
            </TouchableOpacity>
        </View>
    )
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        marginBottom: 16,
        gap: 8,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        paddingHorizontal: 12,
        paddingVertical: 10,
        backgroundColor: '#fff',
        fontSize: 16,
    },
    nameInput: {
        flex: 2,
    },
    quantityInput: {
        flex: 1,
        textAlign: 'center',
    },
    addButton: {
        backgroundColor: '#007AFF',
        borderRadius: 8,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 16,
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
});

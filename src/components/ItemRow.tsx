import React, { useState } from 'react';
import {View,Text,TextInput,TouchableOpacity,StyleSheet,} from 'react-native';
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

  return(
    <View style={[styles.row, item.isPurchased && styles.purchasedRow]}>
      {/* Checkbox Toggle */}
      <TouchableOpacity
        style={styles.checkbox}
        onPress={() => onTogglePurchased(item.id)}
      ></TouchableOpacity>
  )
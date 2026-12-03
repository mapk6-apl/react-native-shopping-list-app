import React, { useState } from 'react';
import {View,Text,TextInput,TouchableOpacity,StyleSheet,} from 'react-native';
import { ShoppingItem } from '../types/shoppingList';

interface ItemRowProps {
  item: ShoppingItem;
  onTogglePurchased: (id: string) => void;
  onDeleteItem: (id: string) => void;
  onEditItem: (id: string, newName: string, newQuantity: number) => void;
}

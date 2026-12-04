import React from 'react'; 
import { SafeAreaView, View, Text, FlatList, StyleSheet, StatusBar, } from 'react-native'; 
import { useSelector, useDispatch } from 'react-redux'; 
import { RootState } from '../store/store'; 
import { addItem, editItem, deleteItem, togglePurchased, } from '../store/shoppingSlice'; 
import { ItemInput } from '../components/ItemInput'; 
import { ItemRow } from '../components/ItemRow';


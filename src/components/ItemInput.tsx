import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Alert, } from 'react-native';

interface ItemInputProps {
    onAddItem: (name: string, quantity: number) => void;
}


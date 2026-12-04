import React from 'react';
import { Provider } from 'react-redux';
import { store } from '../store/store';
import { ShoppingListScreen } from '../screens/ShoppingListScreen';

export default function Index() {
  return (
    <Provider store={store}>
      <ShoppingListScreen />
    </Provider>
  );
}

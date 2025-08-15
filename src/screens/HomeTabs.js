// src/screens/HomeTabs.js
import React from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import CategoryScreen from './CategoryScreen';
import { colors } from '../theme';

const Tab = createMaterialTopTabNavigator();


const maleCategories   = ['mens-shirts', 'mens-shoes', 'mens-watches'];
const femaleCategories = ['womens-dresses', 'womens-shoes', 'womens-watches'];

export default function HomeTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarLabelStyle: { fontWeight: '700', fontSize: 12 },
        tabBarActiveTintColor: colors.text,
        tabBarInactiveTintColor: colors.muted,
        tabBarIndicatorStyle: { backgroundColor: colors.primary, height: 3 },
        tabBarStyle: { backgroundColor: colors.card, elevation: 0 },
      }}
    >
      <Tab.Screen
        name="Masculino"
        children={() => <CategoryScreen categories={maleCategories} />}
      />
      <Tab.Screen
        name="Feminino"
        children={() => <CategoryScreen categories={femaleCategories} />}
      />
    </Tab.Navigator>
  );
}

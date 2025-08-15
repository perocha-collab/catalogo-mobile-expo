// App.js
import React from 'react';
import { StatusBar, Pressable, Text } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store } from './src/store';
import LoginScreen from './src/screens/LoginScreen';
import HomeTabs from './src/screens/HomeTabs';
import ProductDetailsScreen from './src/screens/ProductDetailsScreen';
import { logout } from './src/slices/authSlice';
import { colors } from './src/theme';

const Stack = createNativeStackNavigator();

const navTheme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: colors.background },
};

// Stack só com o Login
function AuthStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: '700' },
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}

// Stack do app após logado
function AppStack() {
  const dispatch = useDispatch();
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: '700' },
        contentStyle: { backgroundColor: colors.background },
        headerBackTitleVisible: false,
      }}
    >
      <Stack.Screen
        name="HomeTabs"
        component={HomeTabs}
        options={{
          title: 'Catálogo',
          headerRight: () => (
            <Pressable
              onPress={() => {
                // Basta deslogar. O gating abaixo trocará para o AuthStack.
                dispatch(logout());
              }}
              style={{ paddingHorizontal: 12, paddingVertical: 6 }}
              accessibilityLabel="Sair"
            >
              <Text style={{ color: '#fff', fontWeight: '700' }}>Sair</Text>
            </Pressable>
          ),
        }}
      />
      <Stack.Screen
        name="ProductDetails"
        component={ProductDetailsScreen}
        options={{ title: 'Detalhes' }}
      />
    </Stack.Navigator>
  );
}

function RootNavigator() {
  // Lê do Redux se está autenticado
  const isAuth = useSelector((s) => s.auth?.isAuthenticated);

  return (
    <NavigationContainer theme={navTheme}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primary} />
      {isAuth ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <RootNavigator />
    </Provider>
  );
}

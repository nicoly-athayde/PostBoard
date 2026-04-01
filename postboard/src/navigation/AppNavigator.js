import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';

// Importa as telas
import FeedScreen       from '../screens/FeedScreen';
import DetalhesScreen   from '../screens/DetalhesScreen';
import FormularioScreen from '../screens/FormularioScreen';
import PerfilScreen     from '../screens/PerfilScreen';
import SobreScreen      from '../screens/SobreScreen';

// Navegadores
const Stack = createNativeStackNavigator();
const Tab   = createBottomTabNavigator();

// ─── Stack da aba Feed ───────────────────────────
function FeedStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#1e3a5f' },
        headerTintColor: '#ffffff',
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen
        name="Feed"
        component={FeedScreen}
        options={{ title: 'PostBoard' }}
      />
      <Stack.Screen
        name="Detalhes"
        component={DetalhesScreen}
        options={{ title: 'Detalhes do Post' }}
      />
    </Stack.Navigator>
  );
}

// ─── Tabs principais ───────────────────────────
export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#1a56db',
        tabBarInactiveTintColor: '#9ca3af',
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopColor: '#e5e7eb',
          borderTopWidth: 1,
          paddingBottom: 4,
          height: 60,
        },
        tabBarIcon: ({ focused }) => {
          const icones = {
            FeedTab:       focused ? '📋' : '📄',
            FormularioTab: focused ? '✏️' : '📝',
            PerfilTab:     focused ? '👤' : '👥',
            SobreTab:      'ℹ️',
          };

          return (
            <Text style={{ fontSize: 22 }}>
              {icones[route.name]}
            </Text>
          );
        },
      })}
    >
      <Tab.Screen
        name="FeedTab"
        component={FeedStack}
        options={{ tabBarLabel: 'Posts' }}
      />

      <Tab.Screen
        name="FormularioTab"
        component={FormularioScreen}
        options={{
          tabBarLabel: 'Novo Post',
          title: 'Novo Post',
          headerShown: true,
          headerStyle: { backgroundColor: '#1e3a5f' },
          headerTintColor: '#ffffff',
        }}
      />

      <Tab.Screen
        name="PerfilTab"
        component={PerfilScreen}
        options={{ tabBarLabel: 'Perfil' }}
      />

      <Tab.Screen
        name="SobreTab"
        component={SobreScreen}
        options={{ tabBarLabel: 'Sobre' }}
      />
    </Tab.Navigator>
  );
}
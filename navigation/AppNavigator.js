import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { Image, Text, View, Platform } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

// Import de tous les écrans
import SplashScreen from '../screens/SplashScreen';
import MainPage from '../screens/MainPage';
import AdkarPage from '../screens/AdkarPage';
import AhaditPage from '../screens/AhaditPage';
import ChatBotPage from '../screens/ChatBotPage';
import SalatPage from '../screens/SalatPage';
import HowToPrayPage from '../screens/HowToPrayPage';
import PrayDetailPage from '../screens/PrayDetailPage';
import SettingsPage from '../screens/SettingsPage';

import PrayerGuidePage from '../screens/PrayerGuidePage';
import LoginPage from '../screens/LoginPage';
import SignupPage from '../screens/SignupPage';

// Création des navigateurs
const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Navigateur par onglets du bas
function BottomTabNavigator() {
  const { colors, isDarkMode } = useTheme();
  const { points } = useAuth();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Acceuil') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Salat') {
            iconName = focused ? 'time' : 'time-outline';
          } else if (route.name === 'Ahadit') {
            iconName = focused ? 'book' : 'book-outline';
          } else if (route.name === 'ChatBot') {
            iconName = focused ? 'chatbubble' : 'chatbubble-outline';
          } else if (route.name === 'Parametre') {
            iconName = focused ? 'settings' : 'settings-outline';
          }

          // Si vous n'avez pas Ionicons, utilisez des emojis
          if (!Ionicons) {
            return <Text>{iconName.includes('outline') ? '○' : '●'}</Text>;
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.tabBar,
          borderTopColor: colors.border,
          height: Platform.OS === 'ios' ? 85 : 60,
          paddingBottom: Platform.OS === 'ios' ? 25 : 8,
          paddingTop: 8,
        },
        headerStyle: {
          backgroundColor: colors.header, // Green in light, Dark in dark
          shadowColor: 'transparent',
        },
        headerTintColor: colors.headerTint,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      })}
    >
      <Tab.Screen
        name="Acceuil"
        component={MainPage}
        options={{
          title: 'Accueil',
          headerTitle: () => (
            <Image
              source={require('../assets/images/logo.png')}
              style={{ width: 150, height: 40, resizeMode: 'contain' }}
            />
          ),
          headerTitleAlign: 'center',
          headerStyle: {
            backgroundColor: isDarkMode ? colors.header : '#166A1A', // Specific override for Homepage if needed, or stick to theme
          },
          headerTintColor: colors.headerTint,
          headerRight: () => (
            <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 15 }}>
              <Ionicons name="star" size={20} color="#FFD700" style={{ marginRight: 5 }} />
              <Text style={{ color: colors.headerTint, fontWeight: 'bold', fontSize: 16 }}>
                {points} pts
              </Text>
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Salat"
        component={SalatPage}
        options={{
          title: 'Salat',
          headerTitle: 'Horaires de Prière'
        }}
      />
      <Tab.Screen
        name="Ahadit"
        component={AhaditPage}
        options={{
          title: 'Ahadith',
          headerTitle: 'Ahadith du Prophète ﷺ'
        }}
      />
      <Tab.Screen
        name="ChatBot"
        component={ChatBotPage}
        options={{
          title: 'ChatBot',
          headerTitle: 'Assistant Islamique'
        }}
      />
      <Tab.Screen
        name="Parametre"
        component={SettingsPage}
        options={{
          title: 'Paramètres',
          headerTitle: 'Paramètres',
          headerShown: false // Hiding default header for Settings to avoid duplication since SettingsPage has its own
        }}
      />
    </Tab.Navigator>
  );
}

// Navigateur principal avec pile (stack)
export default function AppNavigator() {
  const { colors } = useTheme();

  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.header,
        },
        headerTintColor: colors.headerTint,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        headerBackTitleVisible: false,
        cardStyle: {
          backgroundColor: colors.background,
        },
      }}
    >
      {/* Écran de démarrage - pas d'en-tête */}
      <Stack.Screen
        name="Splash"
        component={SplashScreen}
        options={{
          headerShown: false
        }}
      />

      {/* Auth Screens */}
      <Stack.Screen
        name="Login"
        component={LoginPage}
        options={{
          headerShown: false
        }}
      />
      <Stack.Screen
        name="Signup"
        component={SignupPage}
        options={{
          headerShown: false
        }}
      />

      {/* Navigateur par onglets - pas d'en-tête */}
      <Stack.Screen
        name="Main"
        component={BottomTabNavigator}
        options={{
          headerShown: false
        }}
      />

      {/* Écrans de la pile de navigation */}

      {/* Page des Adkar */}
      <Stack.Screen
        name="AdkarPage"
        component={AdkarPage}
        options={{
          title: 'Adkar',
          headerBackTitle: 'Retour'
        }}
      />

      {/* Page "Comment Prier" avec les 5 boutons */}
      <Stack.Screen
        name="HowToPrayPage"
        component={HowToPrayPage}
        options={{
          title: 'Comment Prier',
          headerBackTitle: 'Retour'
        }}
      />

      {/* Nouvelle page: Guide de prière avec images (après clic sur START) */}
      <Stack.Screen
        name="PrayerGuidePage"
        component={PrayerGuidePage}
        options={({ route }) => ({
          title: getPrayerGuideTitle(route.params?.prayerType),
          headerBackTitle: 'Retour'
        })}
      />

      {/* Ancienne page de détails de prière (gardée pour compatibilité) */}
      <Stack.Screen
        name="PrayDetailPage"
        component={PrayDetailPage}
        options={({ route }) => ({
          title: getPrayerTitle(route.params?.prayerType),
          headerBackTitle: 'Retour'
        })}
      />
    </Stack.Navigator>
  );
}

// Fonction utilitaire pour obtenir le titre de la prière
function getPrayerTitle(prayerType) {
  const titles = {
    Fajr: 'Fajr - Prière de l\'Aube',
    Dhuhr: 'Dhuhr - Prière du Midi',
    Asr: 'Asr - Prière de l\'Après-midi',
    Maghrib: 'Maghrib - Prière du Coucher',
    Isha: 'Isha - Prière de la Nuit',
  };
  return titles[prayerType] || 'Détails de la Prière';
}

// Fonction utilitaire pour obtenir le titre du guide de prière
function getPrayerGuideTitle(prayerType) {
  const titles = {
    fajr: 'Guide - Fajr (Aube)',
    dhuhr: 'Guide - Dhuhr (Midi)',
    asr: 'Guide - Asr (Après-midi)',
    maghrib: 'Guide - Maghrib (Coucher)',
    isha: 'Guide - Isha (Nuit)',
  };
  return titles[prayerType] || 'Guide de Prière';
}

// Version alternative si vous avez des problèmes avec Ionicons
function TabBarIcon({ name, focused, color, size }) {
  // Utilisez des emojis comme fallback
  const emojiIcons = {
    'home': '🏠',
    'home-outline': '🏠',
    'time': '⏰',
    'time-outline': '⏰',
    'book': '📖',
    'book-outline': '📖',
    'chatbubble': '💬',
    'chatbubble-outline': '💬',
    'settings': '⚙️',
    'settings-outline': '⚙️',
  };

  return <Text style={{ fontSize: size, color }}>{emojiIcons[name] || '○'}</Text>;
}
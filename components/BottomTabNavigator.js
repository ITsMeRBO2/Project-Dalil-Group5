import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const PRIMARY_COLOR = '#00A86B';
const WHITE = '#FFFFFF';
const BLACK = '#000000';

export default function BottomTabNavigator({ state, descriptors, navigation }) {
  const tabs = [
    {
      name: 'Acceuil',
      icon: 'home',
      label: 'Accueil',
    },
    {
      name: 'Salat',
      icon: 'time',
      label: 'Salat',
    },
    {
      name: 'Ahadit',
      icon: 'book',
      label: 'Ahadith',
    },
    {
      name: 'ChatBot',
      icon: 'chatbubble',
      label: 'ChatBot',
    },
    {
      name: 'Parametre',
      icon: 'settings',
      label: 'Paramètres',
    },
  ];

  return (
    <View style={styles.container}>
      {tabs.map((tab, index) => {
        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: tab.name,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(tab.name);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: 'tabLongPress',
            target: tab.name,
          });
        };

        return (
          <TouchableOpacity
            key={tab.name}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={tab.label}
            testID={`bottom-tab-${tab.name}`}
            onPress={onPress}
            onLongPress={onLongPress}
            style={styles.tabButton}
            activeOpacity={0.7}
          >
            <View style={[
              styles.iconContainer,
              isFocused && styles.iconContainerActive
            ]}>
              <Ionicons
                name={isFocused ? tab.icon : `${tab.icon}-outline`}
                size={24}
                color={isFocused ? PRIMARY_COLOR : '#999'}
              />
            </View>
            <Text style={[
              styles.label,
              isFocused && styles.labelActive
            ]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: WHITE,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    height: 70,
    paddingBottom: 10,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  tabButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    marginBottom: 4,
  },
  iconContainerActive: {
    backgroundColor: PRIMARY_COLOR + '15',
  },
  label: {
    fontSize: 10,
    color: '#999',
    fontWeight: '500',
  },
  labelActive: {
    color: PRIMARY_COLOR,
    fontWeight: 'bold',
  },
});
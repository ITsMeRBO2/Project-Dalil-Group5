import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useColorScheme, StatusBar } from 'react-native';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const systemScheme = useColorScheme();
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadTheme = async () => {
            try {
                const savedTheme = await AsyncStorage.getItem('userTheme');
                if (savedTheme !== null) {
                    setIsDarkMode(savedTheme === 'dark');
                } else {
                    // If no saved preference, default to false (Light) or check system
                    // For now, defaulting to false to match previous app behavior unless system is strictly dark
                    setIsDarkMode(systemScheme === 'dark');
                }
            } catch (e) {
                console.error('Failed to load theme', e);
            } finally {
                setLoading(false);
            }
        };
        loadTheme();
    }, []);

    const toggleTheme = async () => {
        try {
            const newMode = !isDarkMode;
            setIsDarkMode(newMode);
            await AsyncStorage.setItem('userTheme', newMode ? 'dark' : 'light');
        } catch (e) {
            console.error('Failed to save theme', e);
        }
    };

    const theme = {
        isDarkMode,
        toggleTheme,
        colors: isDarkMode ? {
            background: '#121212',
            surface: '#1E1E1E',
            text: '#FFFFFF',
            textPrimary: '#FFFFFF',
            textSecondary: '#AAAAAA',
            textTertiary: '#888888',
            primary: '#00A86B',
            border: '#333333',
            card: '#1E1E1E',
            statusBarStyle: 'light-content',
            tabBar: '#1E1E1E',
            header: '#1E1E1E',
            headerTint: '#FFFFFF',
            icon: '#FFFFFF',
            separator: '#333333',
            warningBackground: '#3E2723',
            warningText: '#FFCCBC',
            inputBackground: '#2C2C2C',
            placeholder: '#666666'
        } : {
            background: '#F2F2F7',
            surface: '#FFFFFF',
            text: '#000000',
            textPrimary: '#000000',
            textSecondary: '#666666',
            textTertiary: '#999999',
            primary: '#00A86B',
            border: '#E5E5EA',
            card: '#FFFFFF',
            statusBarStyle: 'light-content', // Main app header is green, so light content usually
            tabBar: '#FFFFFF',
            header: '#00A86B',
            headerTint: '#FFFFFF',
            icon: '#000000',
            separator: '#F0F0F0',
            warningBackground: '#FFF4E5',
            warningText: '#804000',
            inputBackground: '#FFFFFF',
            placeholder: '#999999'
        }
    };

    if (loading) {
        return null;
    }

    return (
        <ThemeContext.Provider value={theme}>
            <StatusBar
                backgroundColor={theme.colors.isDarkMode ? '#000000' : '#00A86B'}
                barStyle={theme.colors.statusBarStyle}
            />
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);

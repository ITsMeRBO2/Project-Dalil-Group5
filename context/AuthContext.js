
import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getUserPoints, unlockChatbot } from '../services/Database';

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [points, setPoints] = useState(0);
    const [isChatbotUnlocked, setIsChatbotUnlocked] = useState(false);

    useEffect(() => {
        loadUser();
    }, []);

    useEffect(() => {
        if (user?.id) {
            refreshPoints();
        } else {
            setPoints(0);
            setIsChatbotUnlocked(false);
        }
    }, [user]);

    const loadUser = async () => {
        try {
            const storedUser = await AsyncStorage.getItem('user');
            if (storedUser) {
                const parsedUser = JSON.parse(storedUser);
                setUser(parsedUser);
            }
        } catch (e) {
            console.error('Failed to load user', e);
        }
    };

    const login = async (userData) => {
        try {
            await AsyncStorage.setItem('user', JSON.stringify(userData));
            setUser(userData);
        } catch (e) {
            console.error('Failed to save user', e);
        }
    };

    const logout = async () => {
        try {
            await AsyncStorage.removeItem('user');
            setUser(null);
            setPoints(0);
            setIsChatbotUnlocked(false);
        } catch (e) {
            console.error('Failed to remove user', e);
        }
    };

    const refreshPoints = async () => {
        if (user?.id) {
            const data = await getUserPoints(user.id);
            setPoints(data.points);
            setIsChatbotUnlocked(data.isChatbotUnlocked);
        }
    };

    const updatePointsLocally = (newPoints) => {
        setPoints(newPoints);
    }

    const unlockChatbotFeature = async () => {
        if (user?.id) {
            await unlockChatbot(user.id);
            await refreshPoints(); // Sync everything
            return true;
        }
        return false;
    }

    return (
        <AuthContext.Provider value={{
            user,
            login,
            logout,
            points,
            isChatbotUnlocked,
            refreshPoints,
            updatePointsLocally,
            unlockChatbotFeature
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}

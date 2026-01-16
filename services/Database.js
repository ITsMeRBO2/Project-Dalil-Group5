
import * as SQLite from 'expo-sqlite';

let db;

const getDB = async () => {
    if (!db) {
        db = await SQLite.openDatabaseAsync('dalil_users.db');
    }
    return db;
};

export const initDB = async () => {
    try {
        const database = await getDB();
        // Create table if not exists with points column
        await database.execAsync(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password TEXT NOT NULL,
        points INTEGER DEFAULT 0,
        is_chatbot_unlocked INTEGER DEFAULT 0
      );
    `);

        // Helper to check if points column exists and add it if not (for existing databases)
        try {
            await database.execAsync('ALTER TABLE users ADD COLUMN points INTEGER DEFAULT 0;');
        } catch (e) { /* ignore */ }

        try {
            await database.execAsync('ALTER TABLE users ADD COLUMN is_chatbot_unlocked INTEGER DEFAULT 0;');
        } catch (e) { /* ignore */ }

        console.log('Database initialized');
    } catch (error) {
        console.error('Error initializing database:', error);
    }
};

export const registerUser = async (username, email, password) => {
    const database = await getDB();
    try {
        const result = await database.runAsync(
            'INSERT INTO users (username, email, password, points, is_chatbot_unlocked) VALUES (?, ?, ?, 0, 0)',
            username, email, password
        );
        return result;
    } catch (error) {
        console.error('Error registering user:', error);
        throw error;
    }
};

export const loginUser = async (email, password) => {
    const database = await getDB();
    try {
        const user = await database.getFirstAsync(
            'SELECT * FROM users WHERE email = ? AND password = ?',
            email, password
        );
        return user;
    } catch (error) {
        console.error('Error logging in:', error);
        throw error;
    }
};

export const addUserPoints = async (userId, pointsToAdd) => {
    const database = await getDB();
    try {
        await database.runAsync(
            'UPDATE users SET points = points + ? WHERE id = ?',
            pointsToAdd, userId
        );
        // Return new points
        const user = await database.getFirstAsync('SELECT points FROM users WHERE id = ?', userId);
        return user?.points || 0;
    } catch (error) {
        console.error('Error adding points:', error);
        throw error;
    }
};

export const getUserPoints = async (userId) => {
    const database = await getDB();
    try {
        const user = await database.getFirstAsync('SELECT points, is_chatbot_unlocked FROM users WHERE id = ?', userId);
        return {
            points: user?.points || 0,
            isChatbotUnlocked: !!user?.is_chatbot_unlocked
        };
    } catch (error) {
        console.error('Error getting points:', error);
        return { points: 0, isChatbotUnlocked: false };
    }
};

export const unlockChatbot = async (userId) => {
    const database = await getDB();
    try {
        // Check points first
        const user = await database.getFirstAsync('SELECT points FROM users WHERE id = ?', userId);
        if (!user || user.points < 10) {
            throw new Error('Insufficient points');
        }

        // Deduct points and unlock
        await database.runAsync(
            'UPDATE users SET points = points - 10, is_chatbot_unlocked = 1 WHERE id = ?',
            userId
        );

        return true;
    } catch (error) {
        console.error('Error unlocking chatbot:', error);
        throw error;
    }
};

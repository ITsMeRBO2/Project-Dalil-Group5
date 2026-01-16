import axios from 'axios';
import moment from 'moment';

// Configuration de base pour les requêtes API
const API_CONFIG = {
  baseURL: 'http://api.aladhan.com/v1',
  timeout: 10000,
};

// Instance Axios configurée
const apiClient = axios.create(API_CONFIG);

// Fonction pour récupérer les horaires de prière
export const fetchPrayerTimes = async (city = 'Casablanca', country = 'Morocco', method = 8) => {
  try {
    const today = moment().format('DD-MM-YYYY');
    const response = await apiClient.get(
      `/timingsByCity/${today}?city=${city}&country=${country}&method=${method}`
    );
    
    if (response.data.code === 200) {
      return {
        success: true,
        data: response.data.data,
      };
    } else {
      return {
        success: false,
        error: 'Erreur lors de la récupération des horaires',
      };
    }
  } catch (error) {
    console.error('API Error:', error);
    return {
      success: false,
      error: error.message,
    };
  }
};

// Fonction pour récupérer les coordonnées géographiques
export const fetchGeolocation = async () => {
  try {
    // En production, utilisez une API de géolocalisation
    // Pour le moment, retournons des coordonnées par défaut
    return {
      success: true,
      data: {
        latitude: 33.5731,
        longitude: -7.5898,
        city: 'Casablanca',
        country: 'Morocco',
      },
    };
  } catch (error) {
    return {
      success: false,
      error: 'Erreur de géolocalisation',
    };
  }
};

// Fonction pour calculer la Qibla direction
export const calculateQiblaDirection = (latitude, longitude) => {
  // Calcul simplifié de la direction de la Qibla
  const kaabaLat = 21.4225;
  const kaabaLng = 39.8262;
  
  const lat1 = latitude * Math.PI / 180;
  const lng1 = longitude * Math.PI / 180;
  const lat2 = kaabaLat * Math.PI / 180;
  const lng2 = kaabaLng * Math.PI / 180;
  
  const y = Math.sin(lng2 - lng1) * Math.cos(lat2);
  const x = Math.cos(lat1) * Math.sin(lat2) -
            Math.sin(lat1) * Math.cos(lat2) * Math.cos(lng2 - lng1);
  
  const bearing = Math.atan2(y, x) * 180 / Math.PI;
  const qibla = (bearing + 360) % 360;
  
  return Math.round(qibla);
};

// Données de prière de secours (en cas d'échec API)
export const getFallbackPrayerTimes = () => {
  const now = moment();
  return {
    Fajr: '05:30',
    Sunrise: '06:45',
    Dhuhr: '13:00',
    Asr: '16:30',
    Sunset: '18:45',
    Maghrib: '19:00',
    Isha: '20:30',
    Imsak: '05:20',
    Midnight: '00:00',
    date: {
      readable: now.format('DD MMM YYYY'),
      timestamp: now.unix().toString(),
    },
  };
};

// Fonction pour valider une heure de prière
export const validatePrayerTime = (time) => {
  const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
  return timeRegex.test(time);
};

// Fonction pour formater l'heure
export const formatPrayerTime = (time) => {
  if (!time) return '--:--';
  
  const [hours, minutes] = time.split(':');
  const hour = parseInt(hours);
  
  if (hour >= 12) {
    return `${hour === 12 ? 12 : hour - 12}:${minutes} PM`;
  } else {
    return `${hour === 0 ? 12 : hour}:${minutes} AM`;
  }
};

// Export par défaut
export default {
  fetchPrayerTimes,
  fetchGeolocation,
  calculateQiblaDirection,
  getFallbackPrayerTimes,
  validatePrayerTime,
  formatPrayerTime,
};
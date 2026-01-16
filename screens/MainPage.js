import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions,
  Alert,
  ActivityIndicator,
  Platform,
  ImageBackground,
  Image,
} from 'react-native';
import { RefreshControl } from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Feather from 'react-native-vector-icons/Feather';
import Ionicons from 'react-native-vector-icons/Ionicons';
import axios from 'axios';
import moment from 'moment';
import 'moment-hijri';
import * as Location from 'expo-location';
import responsive, { normalize, isSmallDevice, isTablet } from '../utils/responsive';
import { useTheme } from '../context/ThemeContext';

const cardBorderRadius = isTablet ? 20 : 16;
const iconSize = isTablet ? 64 : isSmallDevice ? 40 : 52;
const smallIconSize = isSmallDevice ? 18 : 22;

const getLocation = async () => {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      throw new Error('Permission de localisation refusée');
    }

    const location = await Location.getCurrentPositionAsync({});
    return {
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
    };
  } catch (error) {
    console.log('Erreur de localisation:', error);
    return {
      latitude: 33.5731,
      longitude: -7.5898,
      city: 'Casablanca',
      country: 'Maroc',
    };
  }
};

const fetchPrayerTimes = async (latitude, longitude) => {
  try {
    const today = moment().format('DD-MM-YYYY');
    const method = 8;
    const response = await axios.get(
      `http://api.aladhan.com/v1/timingsByCity/${today}?city=Casablanca&country=Morocco&method=${method}`
    );

    if (response.data.code === 200) {
      return response.data.data.timings;
    } else {
      throw new Error('Erreur API');
    }
  } catch (error) {
    console.log('Erreur API:', error);
    return getDefaultPrayerTimes();
  }
};

const getDefaultPrayerTimes = () => ({
  Fajr: '05:30',
  Sunrise: '06:45',
  Dhuhr: '13:00',
  Asr: '16:30',
  Sunset: '18:45',
  Maghrib: '19:00',
  Isha: '20:30',
  Imsak: '05:20',
  Midnight: '00:00',
});

const findNextPrayer = (prayerTimes) => {
  const now = moment();
  let prayers = [
    { name: 'Fajr', time: prayerTimes.Fajr },
    { name: 'Dhuhr', time: prayerTimes.Dhuhr },
    { name: 'Asr', time: prayerTimes.Asr },
    { name: 'Maghrib', time: prayerTimes.Maghrib },
    { name: 'Isha', time: prayerTimes.Isha },
  ];

  for (let prayer of prayers) {
    const prayerTime = moment(prayer.time, 'HH:mm');
    if (prayerTime.isAfter(now)) {
      return {
        prayer,
        timeRemaining: calculateTimeRemaining(prayer.time),
      };
    }
  }

  return {
    prayer: { name: 'Fajr', time: prayerTimes.Fajr },
    timeRemaining: calculateTimeRemaining(prayerTimes.Fajr, true),
    isTomorrow: true,
  };
};

const calculateTimeRemaining = (prayerTime, isTomorrow = false) => {
  const now = moment();
  let prayerMoment = moment(prayerTime, 'HH:mm');
  if (isTomorrow) prayerMoment.add(1, 'day');
  const duration = moment.duration(prayerMoment.diff(now));
  const hours = Math.floor(duration.asHours());
  const minutes = Math.floor(duration.minutes());
  const seconds = Math.floor(duration.seconds());
  return {
    hours,
    minutes,
    seconds,
    formatted: `${String(hours).padStart(2, '0')}h ${String(minutes).padStart(2, '0')}m`,
    fullFormatted: `${hours}h ${minutes}m ${seconds}s`,
  };
};

const formatPrayerName = (name) => {
  const names = {
    Fajr: 'Fajr (Aube)',
    Dhuhr: 'Dhuhr (Midi)',
    Asr: 'Asr (Après-midi)',
    Maghrib: 'Maghrib (Coucher)',
    Isha: 'Isha (Nuit)',
  };
  return names[name] || name;
};

const getHijriDate = () => {
  const hijri = moment().format('iYYYY/iM/iD');
  const monthNames = {
    1: 'Mouharram',
    2: 'Safar',
    3: 'Rabi‘ al-Awwal',
    4: 'Rabi‘ al-Thani',
    5: 'Joumada al-Awwal',
    6: 'Joumada al-Thani',
    7: 'Rajab',
    8: 'Sha‘ban',
    9: 'Ramadan',
    10: 'Shawwal',
    11: 'Dhou al-Qi‘da',
    12: 'Dhou al-Hijja',
  };
  const [year, month, day] = hijri.split('/');
  const monthName = monthNames[parseInt(month)] || month;
  return `${day} ${monthName} ${year} AH`;
};

export default function MainPage({ navigation }) {
  const { width } = useWindowDimensions();
  const { colors, isDarkMode } = useTheme();

  // Extended palette derived from theme or constants
  const PALETTE = {
    ...colors,
    accentGold: '#D97706',
    accentEmerald: '#059669',
    secondary: '#7C3AED',
    error: '#EF4444',
    surface2: isDarkMode ? '#2C2C2C' : '#F3F4F6',
    primaryLight: isDarkMode ? '#1a3b5c' : '#DBEAFE', // Darker blue for dark mode
  };

  // 📖 Sections Adhkar
  const adkarSections = [
    {
      id: 1,
      title: 'Adhkar du Matin',
      subtitle: 'Protection & Gratitude',
      color: PALETTE.accentGold,
      icon: <Feather name="sun" size={smallIconSize} color={PALETTE.accentGold} />,
      dataKey: 'Adkar Sabah',
    },
    {
      id: 2,
      title: 'Adhkar du Soir',
      subtitle: 'Clôture & Réflexion',
      color: PALETTE.secondary,
      icon: <Feather name="moon" size={smallIconSize} color={PALETTE.secondary} />,
      dataKey: 'Adkar Masa',
    },
    {
      id: 3,
      title: 'Après la Prière',
      subtitle: 'Actions recommandées',
      color: PALETTE.primary,
      icon: <Ionicons name="hand-right-outline" size={smallIconSize} color={PALETTE.primary} />,
      dataKey: 'Adkar Salat',
    },
    {
      id: 4,
      title: 'Adhkar de Protection',
      subtitle: 'Manzil & Ruqya',
      color: PALETTE.error,
      icon: <MaterialCommunityIcons name="shield-check" size={smallIconSize} color={PALETTE.error} />,
      dataKey: 'Adhkar Manzil',
    },
    {
      id: 5,
      title: 'Tasbih & Dhikr',
      subtitle: 'Comptage & Méditation',
      color: PALETTE.accentEmerald,
      icon: <MaterialCommunityIcons name="star-crescent" size={smallIconSize} color={PALETTE.accentEmerald} />,
      dataKey: 'Tasbihat',
    },
  ];

  const [prayerTimes, setPrayerTimes] = useState(null);
  const [nextPrayer, setNextPrayer] = useState({ name: 'Fajr', time: '05:30' });
  const [timeRemaining, setTimeRemaining] = useState('');
  const [hijriDate, setHijriDate] = useState('');
  const [loading, setLoading] = useState(true);
  const [location, setLocation] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      if (prayerTimes) {
        const next = findNextPrayer(prayerTimes);
        setTimeRemaining(next.timeRemaining.formatted);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [prayerTimes]);

  useEffect(() => {
    const initializeData = async () => {
      try {
        setLoading(true);
        setError('');

        const userLocation = await getLocation();
        setLocation(userLocation);

        const times = await fetchPrayerTimes(userLocation.latitude, userLocation.longitude);
        setPrayerTimes(times);

        const next = findNextPrayer(times);
        setNextPrayer(next.prayer);
        setTimeRemaining(next.timeRemaining.formatted);
        setHijriDate(getHijriDate());

      } catch (err) {
        console.error('Erreur initialisation:', err);
        setError(err.message);
        const defaultTimes = getDefaultPrayerTimes();
        setPrayerTimes(defaultTimes);
        const next = findNextPrayer(defaultTimes);
        setNextPrayer(next.prayer);
        setTimeRemaining(next.timeRemaining.formatted);
        setHijriDate(getHijriDate());
        Alert.alert(
          'Mode démo',
          'Impossible de récupérer votre position. Les horaires sont basés sur Casablanca.'
        );
      } finally {
        setLoading(false);
      }
    };

    initializeData();
  }, []);

  const handleRefresh = async () => {
    try {
      setLoading(true);
      setError('');
      const userLocation = await getLocation();
      setLocation(userLocation);
      const times = await fetchPrayerTimes(userLocation.latitude, userLocation.longitude);
      setPrayerTimes(times);
      const next = findNextPrayer(times);
      setNextPrayer(next.prayer);
      setTimeRemaining(next.timeRemaining.formatted);
      setHijriDate(getHijriDate());
    } catch (err) {
      console.error('Erreur refresh:', err);
      setError(err.message);
      const defaultTimes = getDefaultPrayerTimes();
      setPrayerTimes(defaultTimes);
      const next = findNextPrayer(defaultTimes);
      setNextPrayer(next.prayer);
      setTimeRemaining(next.timeRemaining.formatted);
      setHijriDate(getHijriDate());
      Alert.alert('Erreur', 'Impossible de rafraîchir les horaires.');
    } finally {
      setLoading(false);
    }
  };

  const handleAdkarPress = (section) => {
    navigation.navigate('AdkarPage', {
      section: section.title,
      dataKey: section.dataKey
    });
  };

  const prayerCardHeight = isTablet ? 280 : isSmallDevice ? 220 : 260;
  const adkarCardPadding = isSmallDevice ? 12 : 16;

  const prayerList = prayerTimes
    ? [
      { name: 'Fajr', time: prayerTimes.Fajr, icon: 'weather-sunset-up' },
      { name: 'Dhuhr', time: prayerTimes.Dhuhr, icon: 'weather-sunny' },
      { name: 'Asr', time: prayerTimes.Asr, icon: 'weather-partly-cloudy' },
      { name: 'Maghrib', time: prayerTimes.Maghrib, icon: 'weather-sunset-down' },
      { name: 'Isha', time: prayerTimes.Isha, icon: 'weather-night' },
    ]
    : [];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={handleRefresh}
            colors={[colors.primary]}
            tintColor={colors.primary}
            progressBackgroundColor={colors.surface}
          />
        }
      >
        {/* 🟢 Bloc prière principale */}
        <View style={styles.prayerCard}>
          <Image
            source={require('../assets/images/M1.jpeg')}
            style={[StyleSheet.absoluteFill, styles.prayerBackgroundImage]}
            resizeMode="cover"
            blurRadius={3}
          />
          <View style={styles.prayerCardContent}>
            <View style={styles.overlay} />

            <View style={styles.prayerHeader}>
              <View>
                <Text style={styles.prayerHeaderText}>Prochaine prière</Text>
                <Text style={styles.prayerSubheader}>Temps restant avant l'appel</Text>
              </View>
              <TouchableOpacity onPress={handleRefresh} activeOpacity={0.7} accessibilityLabel="Rafraîchir">
                <Feather name="refresh-cw" size={24} color={colors.surface} />
              </TouchableOpacity>
            </View>

            {loading ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={colors.surface} />
                <Text style={styles.loadingText}>Chargement des horaires...</Text>
              </View>
            ) : error ? (
              <View style={styles.loadingContainer}>
                <Feather name="alert-triangle" size={32} color={colors.warningText} />
                <Text style={[styles.loadingText, { color: colors.warningText, marginTop: 12 }]}>
                  Erreur : {error}
                </Text>
                <Text style={[styles.loadingText, { fontSize: normalize(14), marginTop: 8 }]}>
                  Utilisation des horaires par défaut.
                </Text>
              </View>
            ) : (
              <>
                <View style={styles.prayerContent}>
                  <Text style={styles.prayerName}>{formatPrayerName(nextPrayer.name)}</Text>
                  <Text style={styles.prayerTime}>{nextPrayer.time}</Text>

                  <View style={styles.countdownContainer}>
                    <Text style={styles.countdownValue}>{timeRemaining}</Text>
                    <Text style={styles.countdownLabel}>restant</Text>
                  </View>
                </View>

                <View style={styles.hijriContainer}>
                  <Ionicons name="calendar-outline" size={18} color="rgba(255,255,255,0.85)" />
                  <Text style={styles.hijriText}>{hijriDate}</Text>
                </View>
              </>
            )}
          </View>
        </View>

        {/* 📍 Localisation */}
        {
          location && (
            <View style={[styles.locationCard, { backgroundColor: colors.surface }]}>
              <Ionicons name="location-outline" size={16} color={colors.textSecondary} />
              <Text style={[styles.locationText, { color: colors.textSecondary }]}>
                {location.city || 'Casablanca'}, {location.country || 'Maroc'} •{' '}
                {moment().format('ddd D MMM YYYY')}
              </Text>
            </View>
          )
        }

        {/* 📖 Sections Adhkar */}
        <View style={styles.sectionsContainer}>
          <Text style={[styles.sectionsTitle, { color: colors.text }]}>Adhkar du jour</Text>
          {adkarSections.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[styles.adkarCard, { backgroundColor: colors.surface, padding: adkarCardPadding, shadowColor: isDarkMode ? '#000' : '#000' }]}
              onPress={() => handleAdkarPress(item)}
              activeOpacity={0.85}
              accessibilityRole="button"
              accessibilityLabel={`Accéder aux ${item.title}`}
            >
              <View style={styles.adkarContent}>
                <View
                  style={[
                    styles.iconContainer,
                    {
                      backgroundColor: `${item.color}15`,
                      borderColor: `${item.color}30`,
                    },
                  ]}
                >
                  {item.icon}
                </View>

                <View style={styles.textContainer}>
                  <Text style={[styles.adkarTitle, { color: colors.text }]} numberOfLines={1}>
                    {item.title}
                  </Text>
                  <Text style={[styles.adkarSubtitle, { color: colors.textSecondary }]} numberOfLines={1}>
                    {item.subtitle}
                  </Text>
                </View>

                <View style={styles.buttonContainer}>
                  <TouchableOpacity
                    style={[
                      styles.startButton,
                      {
                        backgroundColor: item.color,
                        paddingHorizontal: isSmallDevice ? 14 : 18,
                        paddingVertical: isSmallDevice ? 6 : 8,
                      },
                    ]}
                    onPress={() => handleAdkarPress(item)}
                    activeOpacity={0.7}
                  >
                    <Text style={[styles.startButtonText, { color: '#FFFFFF' }]}>Commencer</Text>
                    <Feather name="arrow-right" size={14} color="#FFFFFF" style={styles.buttonIcon} />
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* ⚡ Accès rapide */}
        <View style={styles.quickActions}>
          <Text style={[styles.quickActionsTitle, { color: colors.text }]}>Accès rapide</Text>
          <View style={styles.actionsContainer}>
            {[
              { icon: 'clock', text: 'Horaires', screen: 'Salat', lib: MaterialCommunityIcons, color: colors.primary },
              { icon: 'message-circle', text: 'Assistant', screen: 'ChatBot', lib: Feather, color: PALETTE.secondary },
              { icon: 'book-open', text: 'Guide', screen: 'HowToPrayPage', lib: Feather, color: PALETTE.accentGold },
              { icon: 'settings', text: 'Paramètres', screen: 'Parametre', lib: Feather, color: colors.textSecondary },
            ].map((action, index) => {
              const IconComponent = action.lib;
              return (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.actionButton,
                    { backgroundColor: colors.surface, shadowColor: isDarkMode ? '#000' : '#000' }
                  ]}
                  onPress={() => navigation.navigate(action.screen)}
                  activeOpacity={0.8}
                  accessibilityRole="button"
                  accessibilityLabel={action.text}
                >
                  <View style={[styles.actionIconWrapper, { backgroundColor: PALETTE.surface2 }]}>
                    <IconComponent name={action.icon} size={28} color={action.color} />
                  </View>
                  <Text style={[styles.actionText, { color: colors.text }]} numberOfLines={1}>
                    {action.text}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* 📅 Toutes les prières */}
        {
          prayerTimes && (
            <View style={[
              styles.allPrayersCard,
              { backgroundColor: colors.surface, shadowColor: isDarkMode ? '#000' : '#000' }
            ]}>
              <Text style={[styles.allPrayersTitle, { color: colors.text }]}>Prières d'aujourd'hui</Text>
              <View style={styles.prayersGrid}>
                {prayerList.map((prayer, index) => (
                  <View
                    key={index}
                    style={[
                      styles.prayerItem,
                      { backgroundColor: PALETTE.surface2 },
                      nextPrayer.name === prayer.name && { backgroundColor: PALETTE.primaryLight, transform: [{ scale: 1.03 }] },
                    ]}
                  >
                    <MaterialCommunityIcons
                      name={prayer.icon}
                      size={26}
                      color={nextPrayer.name === prayer.name ? colors.primary : colors.textSecondary}
                    />
                    <Text
                      style={[
                        styles.prayerItemName,
                        { color: colors.textSecondary },
                        nextPrayer.name === prayer.name && { color: colors.primary },
                      ]}
                      numberOfLines={1}
                    >
                      {prayer.name}
                    </Text>
                    <Text
                      style={[
                        styles.prayerItemTime,
                        { color: colors.primary },
                        nextPrayer.name === prayer.name && { fontWeight: '700' },
                      ]}
                    >
                      {prayer.time}
                    </Text>
                    {nextPrayer.name === prayer.name && (
                      <View style={styles.currentIndicator}>
                        <View style={[styles.currentIndicatorDot, { borderColor: colors.surface }]} />
                      </View>
                    )}
                  </View>
                ))}
              </View>
            </View>
          )
        }

        {/* ℹ️ Info footer */}
        <View style={[styles.infoCard, { backgroundColor: colors.surface }]}>
          <Feather name="info" size={18} color={colors.textSecondary} />
          <Text style={[styles.infoText, { color: colors.textSecondary }]}>
            Les horaires sont calculés selon votre position géographique. Activez la localisation pour plus de
            précision.
          </Text>
        </View>

        <View style={{ height: 24 }} />
      </ScrollView >
    </View >
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: responsive.spacing.xl,
  },
  prayerCard: {
    marginHorizontal: responsive.spacing.md,
    marginTop: responsive.spacing.md,
    borderRadius: cardBorderRadius,
    overflow: 'hidden',
    height: 280,
    backgroundColor: 'transparent',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  prayerBackgroundImage: {
    width: '100%',
    height: '100%',
  },
  prayerCardContent: {
    flex: 1,
    justifyContent: 'space-between',
    padding: responsive.spacing.md,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  prayerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    zIndex: 1,
  },
  prayerHeaderText: {
    color: '#FFFFFF',
    fontSize: normalize(22),
    fontWeight: '700',
    lineHeight: 28,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  prayerSubheader: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: normalize(14),
    marginTop: 2,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 150,
    zIndex: 1,
  },
  loadingText: {
    color: '#FFFFFF',
    fontSize: normalize(15),
    marginTop: 12,
    opacity: 0.9,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  prayerContent: {
    alignItems: 'center',
    marginVertical: responsive.spacing.sm,
    zIndex: 1,
  },
  prayerName: {
    color: '#FFFFFF',
    fontSize: isSmallDevice ? normalize(26) : normalize(34),
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: responsive.spacing.xs,
    textShadowColor: 'rgba(0, 0, 0, 0.7)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  prayerTime: {
    color: '#FFFFFF',
    fontSize: isSmallDevice ? normalize(22) : normalize(28),
    fontWeight: '300',
    opacity: 0.95,
    marginBottom: responsive.spacing.md,
    textShadowColor: 'rgba(0, 0, 0, 0.6)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 3,
  },
  countdownContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  countdownValue: {
    color: '#FFFFFF',
    fontSize: isSmallDevice ? normalize(24) : normalize(30),
    fontWeight: '700',
    fontFamily: 'monospace',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  countdownLabel: {
    color: '#FFFFFF',
    fontSize: normalize(14),
    marginLeft: 8,
    opacity: 0.9,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  hijriContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: responsive.spacing.sm,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.2)',
    zIndex: 1,
  },
  hijriText: {
    color: '#FFFFFF',
    fontSize: normalize(14),
    opacity: 0.9,
    marginLeft: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  locationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: responsive.spacing.md,
    marginBottom: responsive.spacing.md,
    padding: responsive.spacing.sm,
    borderRadius: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  locationText: {
    fontSize: normalize(13),
    marginLeft: 6,
  },
  sectionsContainer: {
    marginHorizontal: responsive.spacing.md,
    marginBottom: responsive.spacing.md,
  },
  sectionsTitle: {
    fontSize: normalize(22),
    fontWeight: '700',
    marginBottom: responsive.spacing.lg,
  },
  adkarCard: {
    borderRadius: cardBorderRadius,
    marginBottom: responsive.spacing.md,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  adkarContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: iconSize,
    height: iconSize,
    borderRadius: iconSize / 2,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
  textContainer: {
    flex: 1,
    marginLeft: isSmallDevice ? 12 : 16,
  },
  adkarTitle: {
    fontSize: normalize(16),
    fontWeight: '600',
    marginBottom: 2,
  },
  adkarSubtitle: {
    fontSize: normalize(13),
  },
  buttonContainer: {
    marginLeft: isSmallDevice ? 8 : 12,
  },
  startButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
  },
  startButtonText: {
    fontWeight: '600',
    fontSize: normalize(13),
  },
  buttonIcon: {
    marginLeft: 6,
  },
  quickActions: {
    marginHorizontal: responsive.spacing.md,
    marginBottom: responsive.spacing.md,
  },
  quickActionsTitle: {
    fontSize: normalize(22),
    fontWeight: '700',
    marginBottom: responsive.spacing.lg,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flex: 1,
    borderRadius: cardBorderRadius,
    alignItems: 'center',
    paddingVertical: 16,
    marginHorizontal: 4,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 6,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  actionIconWrapper: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  actionText: {
    fontSize: normalize(13),
    fontWeight: '600',
    textAlign: 'center',
    paddingHorizontal: 4,
  },
  allPrayersCard: {
    marginHorizontal: responsive.spacing.md,
    marginBottom: responsive.spacing.md,
    padding: responsive.sizes.card.padding,
    borderRadius: cardBorderRadius,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  allPrayersTitle: {
    fontSize: normalize(20),
    fontWeight: '700',
    marginBottom: responsive.spacing.lg,
  },
  prayersGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
  },
  prayerItem: {
    width: '19%',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    position: 'relative',
    marginBottom: 12,
  },
  prayerItemName: {
    fontSize: normalize(13),
    fontWeight: '600',
    marginTop: 6,
    textAlign: 'center',
  },
  prayerItemTime: {
    fontSize: normalize(14),
    fontWeight: '600',
    marginTop: 4,
  },
  currentIndicator: {
    position: 'absolute',
    top: 6,
    right: 6,
  },
  currentIndicatorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#10B981', // Success color
    borderWidth: 2,
  },
  infoCard: {
    flexDirection: 'row',
    marginHorizontal: responsive.spacing.md,
    padding: 16,
    borderRadius: 12,
    alignItems: 'flex-start',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  infoText: {
    flex: 1,
    fontSize: normalize(14),
    lineHeight: 22,
    marginLeft: 10,
  },
});
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
  ActivityIndicator,
  Alert,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import moment from 'moment';
import { useTheme } from '../context/ThemeContext';

const { width } = Dimensions.get('window');

const defaultPrayerTimes = {
  Fajr: '05:30',
  Sunrise: '06:45',
  Dhuhr: '13:00',
  Asr: '16:30',
  Maghrib: '19:00',
  Isha: '20:30',
};

const prayerNames = {
  Fajr: 'Fajr (Subh)',
  Dhuhr: 'Dhuhr (Dohr)',
  Asr: 'Asr',
  Maghrib: 'Maghrib',
  Isha: 'Isha',
};

const prayerIcons = {
  Fajr: 'moon-outline',
  Dhuhr: 'sunny-outline',
  Asr: 'partly-sunny-outline',
  Maghrib: 'sunset-outline',
  Isha: 'moon-outline',
};

export default function SalatPage({ navigation }) {
  const { colors, isDarkMode } = useTheme();

  const COLORS = {
    ...colors,
    primaryLight: isDarkMode ? '#0d3b2e' : '#E0F2E9',
    primaryDark: isDarkMode ? '#4db6ac' : '#00694A',
    surface2: isDarkMode ? '#2C2C2C' : '#F8F9F8',
    textTertiary: isDarkMode ? '#888' : '#999',
    warning: '#FF9800',
  };

  const [prayerTimes, setPrayerTimes] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentPrayer, setCurrentPrayer] = useState(null);
  const [nextPrayer, setNextPrayer] = useState(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    fetchPrayerTimes();
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const fetchPrayerTimes = async () => {
    try {
      setLoading(true);
      const today = moment().format('DD-MM-YYYY');
      const response = await axios.get(
        `http://api.aladhan.com/v1/timingsByCity/${today}?city=Casablanca&country=Morocco&method=8`
      );

      const timings = response.data.data.timings;
      setPrayerTimes(timings);
      findCurrentAndNextPrayer(timings);
    } catch (error) {
      console.error('Error fetching prayer times:', error);
      setPrayerTimes(defaultPrayerTimes);
      findCurrentAndNextPrayer(defaultPrayerTimes);
    } finally {
      setLoading(false);
    }
  };

  const findCurrentAndNextPrayer = (timings) => {
    const now = moment();
    const prayers = [
      { name: 'Fajr', time: timings.Fajr },
      { name: 'Dhuhr', time: timings.Dhuhr },
      { name: 'Asr', time: timings.Asr },
      { name: 'Maghrib', time: timings.Maghrib },
      { name: 'Isha', time: timings.Isha },
    ];

    let current = null;
    let next = null;

    for (let i = 0; i < prayers.length; i++) {
      const prayer = prayers[i];
      const prayerTime = moment(prayer.time, 'HH:mm');

      if (prayerTime.isBefore(now)) {
        current = prayer;
      } else {
        next = prayer;
        break;
      }
    }

    if (!next) {
      next = prayers[0];
    }

    setCurrentPrayer(current);
    setNextPrayer(next);
  };

  const handleHowToPray = () => {
    navigation.navigate('HowToPrayPage');
  };

  const mainPrayers = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

  return (
    <View style={[styles.container, { backgroundColor: COLORS.background }]}>
      {/* Modern Header with Gradient-like look */}
      <View style={[styles.header, { backgroundColor: COLORS.primary }]}>
        <View style={styles.headerTopRow}>
          <Text style={[styles.headerTitle, { color: '#FFFFFF' }]}>Dalil</Text>
          <View style={styles.datePill}>
            <Ionicons name="calendar-outline" size={14} color={COLORS.primary} />
            <Text style={[styles.dateText, { color: COLORS.primary }]}>
              {moment().format('DD MMM YYYY')}
            </Text>
          </View>
        </View>

        <View style={styles.headerMainContent}>
          <Text style={[styles.pageTitle, { color: '#FFFFFF' }]}>Horaires de Prière</Text>
          <Text style={[styles.pageSubtitle, { color: 'rgba(255,255,255,0.8)' }]}>
            Casablanca, Maroc
          </Text>
        </View>
      </View>

      <View style={[styles.contentContainer, { backgroundColor: COLORS.background }]}>
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={COLORS.primary} />
            <Text style={[styles.loadingText, { color: COLORS.textSecondary }]}>Chargement...</Text>
          </View>
        ) : (
          <ScrollView
            style={styles.scrollView}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            {/* Status Card - Featured */}
            {currentPrayer && nextPrayer && (
              <View style={[
                styles.statusCard,
                {
                  backgroundColor: isDarkMode ? COLORS.surface2 : '#FFFFFF',
                  shadowColor: COLORS.primary,
                }
              ]}>
                <View style={[styles.statusHeader, { borderBottomColor: isDarkMode ? '#333' : '#F0F0F0' }]}>
                  <Text style={[styles.statusLabel, { color: COLORS.textSecondary }]}>Prière en cours</Text>
                  <View style={[styles.statusBadge, { backgroundColor: COLORS.primary + '20' }]}>
                    <Text style={[styles.statusBadgeText, { color: COLORS.primary }]}>Aujourd'hui</Text>
                  </View>
                </View>

                <View style={styles.statusBody}>
                  <View style={styles.currentPrayerInfo}>
                    <Text style={[styles.currentPrayerName, { color: COLORS.textPrimary }]}>
                      {prayerNames[currentPrayer.name]}
                    </Text>
                    <Text style={[styles.currentPrayerTime, { color: COLORS.primary }]}>
                      {currentPrayer.time}
                    </Text>
                  </View>
                  <View style={styles.nextPrayerInfo}>
                    <Text style={[styles.nextPrayerLabel, { color: COLORS.textTertiary }]}>Prochaine: {prayerNames[nextPrayer.name]}</Text>
                    <Text style={[styles.nextPrayerTime, { color: COLORS.textSecondary }]}>{nextPrayer.time}</Text>
                  </View>
                </View>
              </View>
            )}

            {/* Prayer List */}
            <View style={styles.listContainer}>
              <Text style={[styles.sectionHeading, { color: COLORS.textPrimary }]}>Aujourd'hui</Text>

              {mainPrayers.map((prayer, index) => {
                if (!prayerTimes) return null;
                const time = prayerTimes[prayer];
                const isCurrent = currentPrayer?.name === prayer;
                const isNext = nextPrayer?.name === prayer;

                return (
                  <View
                    key={prayer}
                    style={[
                      styles.prayerItem,
                      {
                        backgroundColor: isCurrent ? COLORS.primary : (isDarkMode ? COLORS.surface : '#FFFFFF'),
                        borderColor: isNext ? COLORS.warning : 'transparent',
                        borderWidth: isNext ? 1 : 0,
                      }
                    ]}
                  >
                    <View style={styles.prayerItemLeft}>
                      <View style={[
                        styles.iconCircle,
                        { backgroundColor: isCurrent ? 'rgba(255,255,255,0.2)' : (isDarkMode ? '#333' : '#F5F5F5') }
                      ]}>
                        <Ionicons
                          name={prayerIcons[prayer]}
                          size={20}
                          color={isCurrent ? '#FFFFFF' : COLORS.textSecondary}
                        />
                      </View>
                      <Text style={[
                        styles.prayerItemName,
                        { color: isCurrent ? '#FFFFFF' : COLORS.textPrimary }
                      ]}>
                        {prayerNames[prayer]}
                      </Text>
                    </View>

                    <View style={styles.prayerItemRight}>
                      <Text style={[
                        styles.prayerItemTime,
                        { color: isCurrent ? '#FFFFFF' : COLORS.textPrimary }
                      ]}>
                        {time}
                      </Text>
                      {isCurrent && <Ionicons name="volume-high-outline" size={16} color="#FFFFFF" style={{ marginLeft: 8 }} />}
                    </View>
                  </View>
                );
              })}
            </View>

            {/* Action Button */}
            <TouchableOpacity
              style={[styles.learnButton, { backgroundColor: isDarkMode ? COLORS.surface2 : '#FFFFFF', borderColor: COLORS.primary }]}
              onPress={handleHowToPray}
              activeOpacity={0.8}
            >
              <Ionicons name="school-outline" size={24} color={COLORS.primary} />
              <View style={styles.learnButtonContent}>
                <Text style={[styles.learnButtonTitle, { color: COLORS.textPrimary }]}>Apprendre à prier</Text>
                <Text style={[styles.learnButtonSubtitle, { color: COLORS.textSecondary }]}>Guide étape par étape</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={COLORS.textTertiary} />
            </TouchableOpacity>

            <View style={{ height: 100 }} />
          </ScrollView>
        )}
      </View>

      {/* Floating Refresh Button */}
      <TouchableOpacity
        style={[styles.fab, { backgroundColor: COLORS.primary }]}
        onPress={fetchPrayerTimes}
        disabled={loading}
      >
        <Ionicons name="refresh" size={24} color="#FFFFFF" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: Platform.OS === 'android' ? 40 : 60,
    paddingBottom: 80, // Extended background
    paddingHorizontal: 24,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  datePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  dateText: {
    fontSize: 12,
    fontWeight: '700',
    marginLeft: 6,
  },
  headerMainContent: {
    alignItems: 'flex-start',
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  pageSubtitle: {
    fontSize: 16,
    fontWeight: '500',
  },
  contentContainer: {
    flex: 1,
    marginTop: -50, // Overlap header
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 20,
  },
  loadingContainer: {
    marginTop: 100,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
  },
  scrollView: {
    overflow: 'visible', // Allow status card to pop out if needed, though updated style is safer
  },
  scrollContent: {
    paddingTop: 0,
    paddingBottom: 20,
  },
  statusCard: {
    borderRadius: 24,
    padding: 20,
    marginBottom: 24,
    elevation: 8,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 16,
    marginBottom: 16,
    borderBottomWidth: 1,
  },
  statusLabel: {
    fontSize: 14,
    fontWeight: '600',
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusBadgeText: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  statusBody: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  currentPrayerInfo: {
    flex: 1,
  },
  currentPrayerName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  currentPrayerTime: {
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -1,
  },
  nextPrayerInfo: {
    alignItems: 'flex-end',
  },
  nextPrayerLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  nextPrayerTime: {
    fontSize: 16,
    fontWeight: '700',
  },
  listContainer: {
    marginBottom: 24,
  },
  sectionHeading: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
    marginLeft: 4,
  },
  prayerItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    marginBottom: 12,
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  prayerItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  prayerItemName: {
    fontSize: 16,
    fontWeight: '600',
  },
  prayerItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  prayerItemTime: {
    fontSize: 16,
    fontWeight: '700',
  },
  learnButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderStyle: 'dashed',
  },
  learnButtonContent: {
    flex: 1,
    marginLeft: 16,
  },
  learnButtonTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 2,
  },
  learnButtonSubtitle: {
    fontSize: 12,
    fontWeight: '500',
  },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
});
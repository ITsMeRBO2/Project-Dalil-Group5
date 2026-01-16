import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import moment from 'moment';

const { width } = Dimensions.get('window');
const PRIMARY_COLOR = '#00A86B';
const WHITE = '#FFFFFF';

export default function PrayerTimeCard({ prayerTimes, loading }) {
  const [nextPrayer, setNextPrayer] = useState(null);
  const [timeRemaining, setTimeRemaining] = useState('');
  const scaleAnim = useState(new Animated.Value(0.9))[0];

  useEffect(() => {
    if (prayerTimes) {
      findNextPrayer();
      
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }).start();
    }
  }, [prayerTimes]);

  const findNextPrayer = () => {
    const now = moment();
    const prayers = [
      { name: 'Fajr', time: prayerTimes.Fajr },
      { name: 'Dhuhr', time: prayerTimes.Dhuhr },
      { name: 'Asr', time: prayerTimes.Asr },
      { name: 'Maghrib', time: prayerTimes.Maghrib },
      { name: 'Isha', time: prayerTimes.Isha },
    ];

    for (let prayer of prayers) {
      const prayerTime = moment(prayer.time, 'HH:mm');
      if (prayerTime.isAfter(now)) {
        setNextPrayer(prayer);
        calculateTimeRemaining(prayer.time);
        return;
      }
    }

    // Si toutes les prières sont passées, prendre celle du lendemain
    setNextPrayer({ name: 'Fajr', time: prayerTimes.Fajr });
    calculateTimeRemaining(prayerTimes.Fajr, true);
  };

  const calculateTimeRemaining = (prayerTime, isTomorrow = false) => {
    const now = moment();
    let prayerMoment = moment(prayerTime, 'HH:mm');
    
    if (isTomorrow) {
      prayerMoment.add(1, 'day');
    }
    
    const duration = moment.duration(prayerMoment.diff(now));
    const hours = Math.floor(duration.asHours());
    const minutes = Math.floor(duration.minutes());
    
    setTimeRemaining(`${hours}h ${minutes}m`);
    
    // Mettre à jour chaque minute
    setTimeout(calculateTimeRemaining, 60000, prayerTime, isTomorrow);
  };

  const getPrayerName = (name) => {
    const names = {
      Fajr: 'Fajr',
      Dhuhr: 'Dhuhr',
      Asr: 'Asr',
      Maghrib: 'Maghrib',
      Isha: 'Isha',
    };
    return names[name] || name;
  };

  return (
    <Animated.View style={[styles.container, { transform: [{ scale: scaleAnim }] }]}>
      <View style={styles.header}>
        <Ionicons name="time" size={24} color={WHITE} />
        <Text style={styles.headerText}>Prochaine Prière</Text>
      </View>
      
      <View style={styles.content}>
        {loading ? (
          <Text style={styles.loadingText}>Chargement...</Text>
        ) : nextPrayer ? (
          <>
            <View style={styles.prayerInfo}>
              <Text style={styles.prayerName}>{getPrayerName(nextPrayer.name)}</Text>
              <Text style={styles.prayerTime}>{nextPrayer.time}</Text>
            </View>
            
            <View style={styles.timeRemainingContainer}>
              <Ionicons name="timer-outline" size={20} color={WHITE} />
              <Text style={styles.timeRemaining}>{timeRemaining}</Text>
            </View>
          </>
        ) : (
          <Text style={styles.errorText}>Données non disponibles</Text>
        )}
      </View>
      
      <View style={styles.footer}>
        <Ionicons name="calendar-outline" size={16} color={WHITE} />
        <Text style={styles.footerText}>
          {moment().format('DD/MM/YYYY')}
        </Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: PRIMARY_COLOR,
    margin: 16,
    borderRadius: 20,
    padding: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  headerText: {
    color: WHITE,
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  content: {
    alignItems: 'center',
    marginVertical: 10,
  },
  prayerInfo: {
    alignItems: 'center',
    marginBottom: 15,
  },
  prayerName: {
    color: WHITE,
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  prayerTime: {
    color: WHITE,
    fontSize: 28,
    fontWeight: '300',
  },
  timeRemainingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
  },
  timeRemaining: {
    color: WHITE,
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.3)',
  },
  footerText: {
    color: WHITE,
    fontSize: 14,
    marginLeft: 8,
  },
  loadingText: {
    color: WHITE,
    fontSize: 16,
    textAlign: 'center',
  },
  errorText: {
    color: WHITE,
    fontSize: 16,
    textAlign: 'center',
  },
});
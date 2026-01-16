import moment from 'moment';
import 'moment-hijri';

// Données sur les prières
export const prayerData = {
  Fajr: {
    name: 'Fajr',
    arabic: 'صلاة الفجر',
    french: 'Prière de l\'aube',
    time: 'Avant le lever du soleil',
    rakat: {
      sunnahBefore: 2,
      fard: 2,
      sunnahAfter: 0,
      total: 4,
    },
    description: 'La première prière de la journée, marquant le début du jour islamique.',
    importance: 'Le Prophète ﷺ a dit: "Celui qui prie Fajr est sous la protection d\'Allah."',
    sound: 'Audible',
    quranRecitation: 'Longue dans la première rakat, courte dans la seconde',
  },
  Dhuhr: {
    name: 'Dhuhr',
    arabic: 'صلاة الظهر',
    french: 'Prière de la mi-journée',
    time: 'Après que le soleil a dépassé son zénith',
    rakat: {
      sunnahBefore: 4,
      fard: 4,
      sunnahAfter: 2,
      total: 10,
    },
    description: 'La prière du milieu de journée, lorsque le soleil commence à décliner.',
    importance: 'Le Prophète ﷺ n\'a jamais manqué les 4 rakat avant Dhuhr.',
    sound: 'Silencieuse',
    quranRecitation: 'Moyenne dans les deux premières rakat',
  },
  Asr: {
    name: 'Asr',
    arabic: 'صلاة العصر',
    french: 'Prière de l\'après-midi',
    time: 'L\'après-midi jusqu\'au coucher du soleil',
    rakat: {
      sunnahBefore: 0,
      fard: 4,
      sunnahAfter: 0,
      total: 4,
    },
    description: 'La prière du milieu de l\'après-midi, souvent négligée.',
    importance: 'Le Prophète ﷺ a dit: "Celui qui rate la prière d\'Asr, c\'est comme s\'il avait perdu sa famille et ses biens."',
    sound: 'Silencieuse',
    quranRecitation: 'Courte dans toutes les rakat',
  },
  Maghrib: {
    name: 'Maghrib',
    arabic: 'صلاة المغرب',
    french: 'Prière du coucher du soleil',
    time: 'Immédiatement après le coucher du soleil',
    rakat: {
      sunnahBefore: 0,
      fard: 3,
      sunnahAfter: 2,
      total: 5,
    },
    description: 'La prière la plus courte des prières obligatoires.',
    importance: 'Ne doit pas être retardée. Le Prophète ﷺ la priait dès que le soleil disparaissait.',
    sound: 'Audible dans les deux premières rakat',
    quranRecitation: 'Courte dans la première, très courte dans la seconde',
  },
  Isha: {
    name: 'Isha',
    arabic: 'صلاة العشاء',
    french: 'Prière de la nuit',
    time: 'Après la disparition de la lueur rouge du coucher',
    rakat: {
      sunnahBefore: 0,
      fard: 4,
      sunnahAfter: 2,
      total: 6,
    },
    description: 'La dernière prière de la journée.',
    importance: 'Le Prophète ﷺ a dit: "Si les gens savaient la récompense de la prière d\'Isha, ils y viendraient même en rampant."',
    sound: 'Audible dans les deux premières rakat',
    quranRecitation: 'Moyenne dans les deux premières rakat',
  },
};

// Fonction pour obtenir les étapes de chaque prière
export const getPrayerSteps = (prayerName) => {
  const steps = {
    Fajr: [
      'Faire l\'intention (Niyyah) pour la prière de Fajr',
      'Le Takbir (Allahu Akbar) en levant les mains',
      'Réciter Al-Fatiha puis une sourate courte',
      'S\'incliner (Ruku) en disant "Subhana Rabbi al-Adheem"',
      'Se relever en disant "Sami\' Allahu liman hamidah"',
      'Se prosterner (Sujud) en disant "Subhana Rabbi al-A\'la"',
      'S\'asseoir entre les deux prosternations',
      'Refaire une prosternation',
      'Se relever pour la deuxième rakat',
      'Répéter les étapes 3-8',
      'S\'asseoir pour le Tashahhud final',
      'Terminer par le Salam à droite et à gauche',
    ],
    Dhuhr: [
      'Faire l\'intention pour Dhuhr',
      'Première rakat: Al-Fatiha + sourate (silencieusement)',
      'Deuxième rakat: Al-Fatiha + sourate (silencieusement)',
      'Troisième rakat: Seulement Al-Fatiha (silencieusement)',
      'Quatrième rakat: Seulement Al-Fatiha (silencieusement)',
      'Tashahhud après la deuxième et la quatrième rakat',
      'Salam final',
    ],
    Asr: [
      'Comme Dhuhr mais tout est silencieux',
      '4 rakat obligatoires',
      'Pas de sunnah avant ou après spécifique',
      'Importance de la ponctualité',
    ],
    Maghrib: [
      '2 rakat avec récitation audible',
      'Troisième rakat avec seulement Al-Fatiha',
      'Tashahhud après la deuxième et troisième rakat',
      'Salam final',
    ],
    Isha: [
      '4 rakat obligatoires',
      'Deux premières rakat avec récitation audible',
      'Deux dernières rakat silencieuses',
      'Witr recommandé après Isha',
    ],
  };
  
  return steps[prayerName] || steps.Fajr;
};

// Fonction pour calculer l'heure de prière approximative
export const calculatePrayerTime = (prayerName, latitude, longitude, date = new Date()) => {
  // Ceci est une simplification. En réalité, utilisez un algorithme de calcul précis
  const baseTimes = {
    Fajr: '05:30',
    Dhuhr: '13:00',
    Asr: '16:30',
    Maghrib: '19:00',
    Isha: '20:30',
  };
  
  return baseTimes[prayerName] || '--:--';
};

// Fonction pour obtenir la date hijri
export const getHijriDate = () => {
  const hijri = moment().format('iYYYY/iM/iD');
  const monthNames = {
    1: 'Muharram',
    2: 'Safar',
    3: 'Rabi\' al-Awwal',
    4: 'Rabi\' al-Thani',
    5: 'Jumada al-Awwal',
    6: 'Jumada al-Thani',
    7: 'Rajab',
    8: 'Sha\'ban',
    9: 'Ramadan',
    10: 'Shawwal',
    11: 'Dhu al-Qi\'dah',
    12: 'Dhu al-Hijjah',
  };
  
  const [year, month, day] = hijri.split('/');
  const monthName = monthNames[parseInt(month)] || month;
  
  return {
    numeric: hijri,
    formatted: `${day} ${monthName} ${year} AH`,
    year: parseInt(year),
    month: parseInt(month),
    day: parseInt(day),
    monthName: monthName,
  };
};

// Fonction pour obtenir le temps restant jusqu'à la prochaine prière
export const getTimeToNextPrayer = (prayerTimes) => {
  const now = moment();
  const prayers = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
  
  for (let prayer of prayers) {
    const prayerTime = moment(prayerTimes[prayer], 'HH:mm');
    if (prayerTime.isAfter(now)) {
      const duration = moment.duration(prayerTime.diff(now));
      return {
        prayer: prayer,
        time: prayerTimes[prayer],
        hours: Math.floor(duration.asHours()),
        minutes: Math.floor(duration.minutes()),
        seconds: Math.floor(duration.seconds()),
      };
    }
  }
  
  // Si toutes les prières sont passées, prendre celle du lendemain
  const tomorrow = moment().add(1, 'day');
  const tomorrowFajr = moment(prayerTimes.Fajr, 'HH:mm').add(1, 'day');
  const duration = moment.duration(tomorrowFajr.diff(now));
  
  return {
    prayer: 'Fajr',
    time: prayerTimes.Fajr,
    hours: Math.floor(duration.asHours()),
    minutes: Math.floor(duration.minutes()),
    seconds: Math.floor(duration.seconds()),
    isTomorrow: true,
  };
};

// Fonction pour formater le temps restant
export const formatRemainingTime = (timeData) => {
  if (!timeData) return '--:--:--';
  
  if (timeData.isTomorrow) {
    return `Demain ${timeData.time} (${timeData.hours}h ${timeData.minutes}m)`;
  }
  
  return `${timeData.hours}h ${timeData.minutes}m ${timeData.seconds}s`;
};

export default {
  prayerData,
  getPrayerSteps,
  calculatePrayerTime,
  getHijriDate,
  getTimeToNextPrayer,
  formatRemainingTime,
};
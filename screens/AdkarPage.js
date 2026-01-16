import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  useWindowDimensions,
  Alert,
  SafeAreaView,
  StatusBar,

  BackHandler,
  ScrollView,
} from 'react-native';
import responsive, { normalize, isSmallDevice } from '../utils/responsive';

import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { addUserPoints } from '../services/Database';

// Données complètes des Adkar (unchanged)
const adkarData = {
  'Adkar Sabah': [
    {
      id: 1,
      text: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
      translation: 'Nous sommes entrés dans le matin et c\'est à Allah qu\'appartient la royauté, Louange à Allah, il n\'y a de divinité digne d\'être adorée qu\'Allah Seul, sans associé, à Lui la royauté et à Lui la louange et Il est Omnipotent.',
      repetitions: 1,
      count: 1,
      arabicFontSize: 22,
    },
    {
      id: 2,
      text: 'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ',
      translation: 'Ô Allah, c\'est par Ta grâce que nous entrons dans le matin, c\'est par Ta grâce que nous entrons dans le soir, c\'est par Ta grâce que nous vivons, c\'est par Ta grâce que nous mourons et c\'est vers Toi que sera la résurrection.',
      repetitions: 1,
      count: 1,
      arabicFontSize: 24,
    },
    {
      id: 3,
      text: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
      translation: 'Gloire à Allah et Louange à Lui.',
      repetitions: 100,
      count: 100,
      arabicFontSize: 28,
    },
    {
      id: 4,
      text: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
      translation: 'Il n\'y a de divinité digne d\'être adorée qu\'Allah Seul, sans associé, à Lui la royauté et à Lui la louange et Il est Omnipotent.',
      repetitions: 10,
      count: 10,
      arabicFontSize: 22,
    },
    {
      id: 5,
      text: 'سُبْحَانَ اللَّهِ الْعَظِيمِ وَبِحَمْدِهِ',
      translation: 'Gloire à Allah l\'Immense et Louange à Lui.',
      repetitions: 100,
      count: 100,
      arabicFontSize: 24,
    },
  ],
  'Adkar Masa': [
    {
      id: 1,
      text: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
      translation: 'Nous sommes entrés dans le soir et c\'est à Allah qu\'appartient la royauté, Louange à Allah, il n\'y a de divinité digne d\'être adorée qu\'Allah Seul, sans associé, à Lui la royauté et à Lui la louange et Il est Omnipotent.',
      repetitions: 1,
      count: 1,
      arabicFontSize: 22,
    },
    {
      id: 2,
      text: 'اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ',
      translation: 'Ô Allah, c\'est par Ta grâce que nous entrons dans le soir, c\'est par Ta grâce que nous entrons dans le matin, c\'est par Ta grâce que nous vivons, c\'est par Ta grâce que nous mourons et c\'est vers Toi que sera le retour.',
      repetitions: 1,
      count: 1,
      arabicFontSize: 22,
    },
    {
      id: 3,
      text: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
      translation: 'Gloire à Allah et Louange à Lui.',
      repetitions: 100,
      count: 100,
      arabicFontSize: 28,
    },
    {
      id: 4,
      text: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ',
      translation: 'Je cherche refuge auprès des paroles parfaites d\'Allah contre le mal de ce qu\'Il a créé.',
      repetitions: 3,
      count: 3,
      arabicFontSize: 24,
    },
  ],
  'Adkar Salat': [
    {
      id: 1,
      text: 'أَسْتَغْفِرُ اللَّهَ',
      translation: 'Je demande pardon à Allah (3 fois).',
      repetitions: 3,
      count: 3,
      arabicFontSize: 28,
    },
    {
      id: 2,
      text: 'اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ',
      translation: 'Ô Allah, Tu es la Paix et de Toi vient la paix. Tu es Béni, Ô Détenteur de la Majesté et de la Générosité.',
      repetitions: 1,
      count: 1,
      arabicFontSize: 22,
    },
    {
      id: 3,
      text: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ',
      translation: 'Il n\'y a de divinité digne d\'être adorée qu\'Allah Seul, sans associé, à Lui la royauté et à Lui la louange et Il est Omnipotent.',
      repetitions: 10,
      count: 10,
      arabicFontSize: 22,
    },
  ],
  'Adhkar Manzil': [
    {
      id: 1,
      text: 'قُلْ هُوَ اللَّهُ أَحَدٌ',
      translation: 'Dis: "Il est Allah, Unique" (3 fois).',
      repetitions: 3,
      count: 3,
      arabicFontSize: 28,
    },
    {
      id: 2,
      text: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ',
      translation: 'Dis: "Je cherche refuge auprès du Seigneur de l\'aube naissante" (3 fois).',
      repetitions: 3,
      count: 3,
      arabicFontSize: 26,
    },
    {
      id: 3,
      text: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ',
      translation: 'Dis: "Je cherche refuge auprès du Seigneur des hommes" (3 fois).',
      repetitions: 3,
      count: 3,
      arabicFontSize: 26,
    },
  ],
  'Tasbihat': [
    {
      id: 1,
      text: 'سُبْحَانَ اللَّهِ',
      translation: 'Gloire à Allah',
      repetitions: 33,
      count: 33,
      arabicFontSize: 30,
    },
    {
      id: 2,
      text: 'الْحَمْدُ لِلَّهِ',
      translation: 'Louange à Allah',
      repetitions: 33,
      count: 33,
      arabicFontSize: 30,
    },
    {
      id: 3,
      text: 'اللَّهُ أَكْبَرُ',
      translation: 'Allah est le plus Grand',
      repetitions: 34,
      count: 34,
      arabicFontSize: 30,
    },
  ],
};

export default function AdkarPage({ route, navigation }) {
  const { width, height } = useWindowDimensions();
  const { colors, isDarkMode } = useTheme();
  const { user, updatePointsLocally } = useAuth();

  const { section, dataKey } = route.params || {
    section: 'Adhkar du Matin',
    dataKey: 'Adkar Sabah'
  };

  const [currentDikrIndex, setCurrentDikrIndex] = useState(0);
  const [adkarList, setAdkarList] = useState(adkarData[dataKey] || adkarData['Adkar Sabah']);
  const [isCompleted, setIsCompleted] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  const currentDikr = adkarList[currentDikrIndex];
  const totalDikrs = adkarList.length;
  const progress = ((currentDikrIndex + 1) / totalDikrs) * 100;

  useEffect(() => {
    // Animation d'entrée
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();

    // Gérer le bouton retour Android
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      handleBackPress
    );

    return () => backHandler.remove();
  }, [currentDikrIndex]);

  const handleBackPress = () => {
    if (currentDikrIndex > 0) {
      goToPreviousDikr();
      return true;
    }
    return false;
  };

  const handleDikrPress = () => {
    if (currentDikr.count > 0) {
      const newCount = currentDikr.count - 1;

      // Animation de clic
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 0.95,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start();

      // Mettre à jour le compteur
      setAdkarList(prevList =>
        prevList.map((item, index) =>
          index === currentDikrIndex ? { ...item, count: newCount } : item
        )
      );
    }
  };

  const goToNextDikr = () => {
    if (currentDikrIndex < totalDikrs - 1) {
      // Animation de sortie
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: -50,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setCurrentDikrIndex(currentDikrIndex + 1);

        // Réinitialiser les animations pour le nouveau dikr
        fadeAnim.setValue(0);
        slideAnim.setValue(50);

        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.spring(slideAnim, {
            toValue: 0,
            tension: 50,
            friction: 7,
            useNativeDriver: true,
          }),
        ]).start();
      });
    } else {
      setIsCompleted(true);

      // Award Point
      if (user?.id) {
        addUserPoints(user.id, 1).then(newPoints => {
          updatePointsLocally(newPoints);
          Alert.alert('Félicitations ! +1 Point 🌟', `Vous avez terminé ${section}. Vous avez maintenant ${newPoints} points.`);
        }).catch(err => console.error(err));
      }

      Alert.alert(
        'Félicitations ! 🎉',
        `Vous avez terminé tous les dikrs de ${section}.`,
        [
          {
            text: 'Recommencer',
            onPress: () => {
              resetAllCounters();
              setCurrentDikrIndex(0);
              setIsCompleted(false);
            },
          },
          {
            text: 'Retour',
            onPress: () => navigation.goBack(),
            style: 'cancel',
          },
        ]
      );
    }
  };

  const goToPreviousDikr = () => {
    if (currentDikrIndex > 0) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 50,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start(() => {
        setCurrentDikrIndex(currentDikrIndex - 1);

        fadeAnim.setValue(0);
        slideAnim.setValue(-50);

        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.spring(slideAnim, {
            toValue: 0,
            tension: 50,
            friction: 7,
            useNativeDriver: true,
          }),
        ]).start();
      });
    }
  };

  const resetCurrentDikr = () => {
    // Réinitialisation directe sans confirmation pour une meilleure expérience utilisateur
    setAdkarList(prevList =>
      prevList.map((item, index) =>
        index === currentDikrIndex
          ? { ...item, count: item.repetitions }
          : item
      )
    );
  };

  const resetAllCounters = () => {
    setAdkarList(prevList =>
      prevList.map(item => ({
        ...item,
        count: item.repetitions
      }))
    );
    Alert.alert('Réinitialisé', 'Tous les compteurs ont été réinitialisés.');
  };

  const skipToDikr = (index) => {
    if (index !== currentDikrIndex) {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start(() => {
        setCurrentDikrIndex(index);
        fadeAnim.setValue(0);

        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }).start();
      });
    }
  };

  // Calculs responsive
  const arabicFontSize = normalize(currentDikr?.arabicFontSize || 24);
  const translationFontSize = normalize(isSmallDevice ? 14 : 16);
  const counterFontSize = normalize(isSmallDevice ? 20 : 24);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar backgroundColor={colors.header} barStyle="light-content" />

      {/* En-tête avec progression */}
      <View style={[styles.header, { backgroundColor: colors.header }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={[
            styles.backButtonText,
            { fontSize: normalize(24), color: colors.headerTint }
          ]}>
            ←
          </Text>
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <Text style={[
            styles.headerTitle,
            { fontSize: normalize(isSmallDevice ? 16 : 18), color: colors.headerTint }
          ]}>
            {section}
          </Text>
          <Text style={[
            styles.headerSubtitle,
            { fontSize: normalize(isSmallDevice ? 12 : 14), color: colors.headerTint }
          ]}>
            Dikr {currentDikrIndex + 1} sur {totalDikrs}
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.resetAllButton, { backgroundColor: 'rgba(255, 255, 255, 0.2)' }]}
          onPress={resetAllCounters}
        >
          <Text style={[
            styles.resetAllText,
            { fontSize: normalize(isSmallDevice ? 12 : 14), color: colors.headerTint }
          ]}>
            ↻ Tout
          </Text>
        </TouchableOpacity>
      </View>

      {/* Barre de progression */}
      <View style={[styles.progressContainer, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <View style={[styles.progressBackground, { backgroundColor: colors.border }]}>
          <View
            style={[
              styles.progressFill,
              { width: `${progress}%`, backgroundColor: colors.primary }
            ]}
          />
        </View>
        <Text style={[
          styles.progressText,
          { fontSize: normalize(12), color: colors.textSecondary }
        ]}>
          {currentDikrIndex + 1}/{totalDikrs}
        </Text>
      </View>

      {/* Contenu principal - Dikr au centre */}
      {/* Contenu principal - Dikr au centre - Scrollable */}
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        style={styles.scrollView}
      >
        <Animated.View
          style={[
            styles.dikrContainer,
            {
              backgroundColor: colors.surface,
              opacity: fadeAnim,
              transform: [
                { scale: scaleAnim },
                { translateY: slideAnim },
              ],
              shadowColor: isDarkMode ? '#000' : '#000'
            },
          ]}
        >
          {/* Numéro du dikr */}
          <View style={[
            styles.dikrNumberContainer,
            {
              backgroundColor: colors.primary,
              width: normalize(40),
              height: normalize(40),
              borderRadius: normalize(20),
            }
          ]}>
            <Text style={[
              styles.dikrNumber,
              { fontSize: normalize(18), color: '#FFFFFF' }
            ]}>
              {currentDikr.id}
            </Text>
          </View>

          {/* Texte arabe */}
          <View style={styles.arabicContainer}>
            <Text style={[
              styles.arabicText,
              {
                color: colors.text,
                fontSize: arabicFontSize,
                lineHeight: arabicFontSize * 1.6,
              }
            ]}>
              {currentDikr.text}
            </Text>
          </View>

          {/* Traduction */}
          <View style={[styles.translationContainer, { borderTopColor: colors.border }]}>
            <Text style={[
              styles.translationText,
              {
                color: colors.textSecondary,
                fontSize: translationFontSize,
                lineHeight: translationFontSize * 1.5,
              }
            ]}>
              {currentDikr.translation}
            </Text>
          </View>

          {/* Compteur */}
          <View style={styles.counterContainer}>
            <TouchableOpacity
              style={[
                styles.counterButton,
                {
                  backgroundColor: currentDikr.count > 0 ? colors.primary : '#4CAF50',
                  opacity: currentDikr.count > 0 ? 1 : 0.7,
                }
              ]}
              onPress={handleDikrPress}
              activeOpacity={0.8}
            >
              <Text style={[
                styles.counterText,
                { fontSize: counterFontSize, color: '#FFFFFF' }
              ]}>
                {currentDikr.count > 0 ? currentDikr.count : '✓'}
              </Text>
              <Text style={[
                styles.counterLabel,
                { fontSize: normalize(isSmallDevice ? 12 : 14), color: '#FFFFFF' }
              ]}>
                {currentDikr.count > 0 ? 'Cliquez pour décrémenter' : 'Terminé !'}
              </Text>
            </TouchableOpacity>

            <View style={styles.counterInfo}>
              <Text style={[
                styles.repetitionsText,
                { fontSize: normalize(14), color: colors.textSecondary }
              ]}>
                Répétitions: {currentDikr.repetitions}
              </Text>

              <TouchableOpacity
                style={[styles.resetButton, { borderColor: colors.primary }]}
                onPress={resetCurrentDikr}
              >
                <Text style={[
                  styles.resetButtonText,
                  { fontSize: normalize(12), color: colors.primary }
                ]}>
                  ↻ Réinitialiser
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </Animated.View>

        {/* Indicateurs de pagination (points) */}
        <View style={styles.pagination}>
          {adkarList.map((_, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.paginationDot,
                { backgroundColor: index === currentDikrIndex ? colors.primary : colors.border },
                index === currentDikrIndex && styles.paginationDotActive,
              ]}
              onPress={() => skipToDikr(index)}
            />
          ))}
        </View>

      </ScrollView>

      {/* Navigation - Boutons Précédent/Suivant */}
      <View style={[styles.navigation, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
        <TouchableOpacity
          style={[
            styles.navButton,
            styles.prevButton,
            { backgroundColor: isDarkMode ? '#333' : '#F5F5F5', borderColor: colors.primary },
            currentDikrIndex === 0 && styles.navButtonDisabled,
          ]}
          onPress={goToPreviousDikr}
          disabled={currentDikrIndex === 0}
        >
          <Text style={[
            styles.navButtonText,
            { fontSize: normalize(isSmallDevice ? 14 : 16), color: isDarkMode ? '#FFFFFF' : colors.primary }
          ]}>
            ← Précédent
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.navButton,
            styles.nextButton,
            { backgroundColor: colors.primary }
          ]}
          onPress={goToNextDikr}
        >
          <Text style={[
            styles.navButtonText,
            { fontSize: normalize(isSmallDevice ? 14 : 16), color: '#FFFFFF' }
          ]}>
            {currentDikrIndex < totalDikrs - 1 ? 'Suivant →' : 'Terminer 🎉'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Statistiques en bas */}

    </SafeAreaView >
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: '#F5F5F5',
  },
  header: {
    // backgroundColor: PRIMARY_COLOR,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: responsive.spacing.md,
    paddingVertical: responsive.spacing.sm,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 5,
  },
  backButton: {
    padding: responsive.spacing.sm,
  },
  backButtonText: {
    // color: WHITE,
    fontWeight: 'bold',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    // color: WHITE,
    fontWeight: 'bold',
    marginBottom: responsive.spacing.xs,
  },
  headerSubtitle: {
    // color: WHITE,
    opacity: 0.9,
  },
  resetAllButton: {
    paddingHorizontal: responsive.spacing.sm,
    paddingVertical: responsive.spacing.xs,
    // backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 15,
  },
  resetAllText: {
    // color: WHITE,
    fontWeight: 'bold',
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: responsive.spacing.md,
    paddingVertical: responsive.spacing.sm,
    // backgroundColor: WHITE,
    borderBottomWidth: 1,
    // borderBottomColor: '#E0E0E0',
  },
  progressBackground: {
    flex: 1,
    height: 6,
    // backgroundColor: '#E0E0E0',
    borderRadius: 3,
    overflow: 'hidden',
    marginRight: responsive.spacing.sm,
  },
  progressFill: {
    height: '100%',
    // backgroundColor: PRIMARY_COLOR,
    borderRadius: 3,
  },
  progressText: {
    // color: '#666',
    fontWeight: 'bold',
    minWidth: 40,
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: responsive.spacing.lg,
    paddingVertical: responsive.spacing.md,
  },
  dikrContainer: {
    width: '100%',
    maxWidth: 500,
    // backgroundColor: WHITE,
    borderRadius: responsive.sizes.card.borderRadius,
    padding: responsive.spacing.xl,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  dikrNumberContainer: {
    // backgroundColor: PRIMARY_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: responsive.spacing.lg,
  },
  dikrNumber: {
    // color: WHITE,
    fontWeight: 'bold',
  },
  arabicContainer: {
    width: '100%',
    marginBottom: responsive.spacing.xl,
  },
  arabicText: {
    // color: BLACK,
    textAlign: 'right',
    fontWeight: '500',
  },
  translationContainer: {
    width: '100%',
    marginBottom: responsive.spacing.xl,
    paddingTop: responsive.spacing.lg,
    borderTopWidth: 1,
    // borderTopColor: '#F0F0F0',
  },
  translationText: {
    // color: '#666',
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 24,
  },
  counterContainer: {
    width: '100%',
    alignItems: 'center',
  },
  counterButton: {
    width: responsive.widthPercentage(30),
    height: responsive.widthPercentage(30),
    borderRadius: responsive.widthPercentage(15),
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: responsive.spacing.md,
    elevation: 3,
  },
  counterText: {
    // color: WHITE,
    fontWeight: 'bold',
  },
  counterLabel: {
    // color: WHITE,
    marginTop: responsive.spacing.xs,
    opacity: 0.9,
    textAlign: 'center',
  },
  counterInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: responsive.spacing.sm,
  },
  repetitionsText: {
    // color: '#666',
  },
  resetButton: {
    paddingHorizontal: responsive.spacing.sm,
    paddingVertical: responsive.spacing.xs,
    borderRadius: 15,
    borderWidth: 1,
    // borderColor: PRIMARY_COLOR,
  },
  resetButtonText: {
    // color: PRIMARY_COLOR,
    fontWeight: 'bold',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: responsive.spacing.xl,
  },
  paginationDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    // backgroundColor: '#E0E0E0',
    marginHorizontal: responsive.spacing.xs,
  },
  paginationDotActive: {
    // backgroundColor: PRIMARY_COLOR,
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  navigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: responsive.spacing.lg,
    paddingVertical: responsive.spacing.md,
    // backgroundColor: WHITE,
    borderTopWidth: 1,
    // borderTopColor: '#F0F0F0',
  },
  navButton: {
    flex: 1,
    paddingVertical: responsive.spacing.md,
    borderRadius: responsive.sizes.card.borderRadius,
    alignItems: 'center',
    marginHorizontal: responsive.spacing.sm,
  },
  prevButton: {
    // backgroundColor: '#F5F5F5',
    borderWidth: 2,
    // borderColor: PRIMARY_COLOR,
  },
  nextButton: {
    // backgroundColor: PRIMARY_COLOR,
  },
  navButtonDisabled: {
    opacity: 0.5,
  },
  navButtonText: {
    fontWeight: 'bold',
    // color: PRIMARY_COLOR,
  },
});
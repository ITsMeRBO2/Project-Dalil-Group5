import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  useWindowDimensions,
  SafeAreaView,
  ScrollView,
  Animated,
  Easing,
  Dimensions,
} from 'react-native';
import responsive, { normalize, isSmallDevice, isTablet } from '../utils/responsive';
import {
  Ionicons,
  MaterialIcons,
  FontAwesome5,
  Feather
} from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Données des prières avec icônes professionnelles
const prayersData = [
  {
    id: 1,
    name: 'Fajr',
    title: 'Fajr (Prière de l\'Aube)',
    rakat: 2,
    time: 'Avant le lever du soleil',
    description: 'La prière de Fajr marque le début de la journée islamique.',
    color: '#4A90E2',
    icon: 'sunrise',
    iconType: 'feather',
    gradient: ['#4A90E2', '#5FA0EE'],
  },
  {
    id: 2,
    name: 'Dhuhr',
    title: 'Dhuhr (Prière de la Mi-journée)',
    rakat: 4,
    time: 'Après le zénith du soleil',
    description: 'La prière de Dhuhr est la prière du milieu de journée.',
    color: '#00A86B',
    icon: 'sun',
    iconType: 'feather',
    gradient: ['#00A86B', '#00C073'],
  },
  {
    id: 3,
    name: 'Asr',
    title: 'Asr (Prière de l\'Après-midi)',
    rakat: 4,
    time: 'Jusqu’au coucher du soleil',
    description: 'La prière d\'Asr est la prière du milieu de l\'après-midi.',
    color: '#FF9500',
    icon: 'cloud-sun',
    iconType: 'fontawesome5',
    gradient: ['#FF9500', '#FFAA33'],
  },
  {
    id: 4,
    name: 'Maghrib',
    title: 'Maghrib (Prière du Coucher)',
    rakat: 3,
    time: ' Après le coucher du soleil',
    description: 'La prière la plus courte des prières obligatoires.',
    color: '#FF3B30',
    icon: 'sunset',
    iconType: 'feather',
    gradient: ['#FF3B30', '#FF554A'],
  },
  {
    id: 5,
    name: 'Isha',
    title: 'Isha (Prière de la Nuit)',
    rakat: 4,
    time: 'Après  la lueur rouge',
    description: 'La dernière prière de la journée.',
    color: '#5856D6',
    icon: 'moon',
    iconType: 'feather',
    gradient: ['#5856D6', '#6B6AE6'],
  },
];

// Données pour les sections
const sectionsData = [
  {
    id: 1,
    title: 'Sélection',
    description: 'Choisissez une prière',
    icon: 'check-circle',
    iconType: 'feather',
    color: '#00A86B',
  },
  {
    id: 2,
    title: 'Informations',
    description: 'Détails de la prière',
    icon: 'info',
    iconType: 'feather',
    color: '#0984E3',
  },
  {
    id: 3,
    title: 'Étapes',
    description: 'Instructions détaillées',
    icon: 'list',
    iconType: 'feather',
    color: '#FF9500',
  },
  {
    id: 4,
    title: 'Guide Visuel',
    description: 'Images étape par étape',
    icon: 'camera',
    iconType: 'feather',
    color: '#5856D6',
  },
];

// Étapes textuelles pour chaque prière
const prayerSteps = {
  Fajr: [
    'Intention (Niyyah) pour la prière de Fajr',
    'Takbirat al-Ihram (Allahu Akbar)',
    'Récitation d\'Al-Fatiha',
    'Récitation d\'une sourate courte',
    'Ruku\' (inclinaison)',
    'Sujud (prosternation)',
    'Deuxième Rakat',
    'Tashahhud et Salam',
  ],
  Dhuhr: [
    '4 Rakat Obligatoires',
    'Récitation silencieuse',
    'Tashahhud après la 2ème rakat',
    'Tashahhud final après la 4ème rakat',
    '4 rakat sunnah avant',
    '2 rakat sunnah après',
  ],
  Asr: [
    '4 Rakat similaires à Dhuhr',
    'Tout est silencieux',
    'Ne pas retarder cette prière',
    'Importance de la ponctualité',
  ],
  Maghrib: [
    '2 rakat avec récitation audible',
    'Troisième rakat avec seulement Al-Fatiha',
    'Tashahhud après la deuxième et troisième rakat',
    'Salam final',
    '2 rakat sunnah après',
  ],
  Isha: [
    '4 rakat obligatoires',
    'Deux premières rakat avec récitation audible',
    'Deux dernières rakat silencieuses',
    'Witr recommandé après Isha',
    '2 rakat sunnah après',
  ],
};

const SectionCard = ({ section, index, isActive, onPress, animation, themeColors, isDarkMode }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const opacityAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    if (isActive) {
      Animated.parallel([
        Animated.timing(scaleAnim, {
          toValue: 1.05,
          duration: 300,
          easing: Easing.bezier(0.4, 0, 0.2, 1),
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 300,
          easing: Easing.bezier(0.4, 0, 0.2, 1),
          useNativeDriver: true,
        }),
        Animated.timing(opacityAnim, {
          toValue: 0.8,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [isActive]);

  return (
    <Animated.View
      style={[
        styles.sectionCard,
        {
          transform: [{ scale: scaleAnim }],
          opacity: opacityAnim,
          borderColor: isActive ? section.color : themeColors.border,
          borderWidth: isActive ? 2 : 1,
          backgroundColor: isActive ? (isDarkMode ? `${section.color}30` : `${section.color}15`) : themeColors.surface,
          shadowColor: isDarkMode ? '#000' : '#000'
        },
      ]}
    >
      <TouchableOpacity
        onPress={onPress}
        style={styles.sectionTouchable}
        activeOpacity={0.7}
      >
        <View style={styles.sectionIconContainer}>
          <View style={[styles.sectionIconCircle, { backgroundColor: section.color }]}>
            {section.iconType === 'feather' ? (
              <Feather name={section.icon} size={24} color="#FFFFFF" />
            ) : section.iconType === 'material' ? (
              <MaterialIcons name={section.icon} size={24} color="#FFFFFF" />
            ) : (
              <Ionicons name={section.icon} size={24} color="#FFFFFF" />
            )}
          </View>
        </View>
        <View style={styles.sectionContent}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionNumber, { color: themeColors.textSecondary }]}>0{index + 1}</Text>
            <View style={[styles.sectionDot, { backgroundColor: section.color }]} />
          </View>
          <Text style={[
            styles.sectionTitle,
            { color: isActive ? section.color : themeColors.textSecondary }
          ]}>
            {section.title}
          </Text>
          <Text style={[styles.sectionDescription, { color: themeColors.textTertiary }]}>{section.description}</Text>
        </View>
        <View style={styles.sectionArrow}>
          <Ionicons
            name="chevron-forward"
            size={20}
            color={isActive ? section.color : themeColors.placeholder}
          />
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default function HowToPrayPage({ navigation }) {
  const { width, height } = useWindowDimensions();
  const { colors, isDarkMode } = useTheme();

  const [selectedPrayer, setSelectedPrayer] = useState('Fajr');
  const [activeSection, setActiveSection] = useState(0);
  const scrollViewRef = useRef(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  const prayer = prayersData.find(p => p.name === selectedPrayer) || prayersData[0];
  const steps = prayerSteps[selectedPrayer] || [];

  useEffect(() => {
    // Animation d'entrée
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        easing: Easing.bezier(0.4, 0, 0.2, 1),
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const handlePrayerSelect = (prayerName) => {
    setSelectedPrayer(prayerName);
    setActiveSection(0); // Retour à la première section
  };

  const handleStartGuide = (prayerName) => {
    navigation.navigate('PrayerGuidePage', {
      prayerName: prayerName,
      totalImages: prayersData.find(p => p.name === prayerName)?.images || 4
    });
  };

  const renderPrayerIcon = (prayerItem) => {
    switch (prayerItem.iconType) {
      case 'feather':
        return <Feather name={prayerItem.icon} size={24} color="#FFFFFF" />
      case 'fontawesome5':
        return <FontAwesome5 name={prayerItem.icon} size={24} color="#FFFFFF" />;
      default:
        return <Ionicons name="sunny" size={24} color="#FFFFFF" />;
    }
  };

  const renderContent = () => {
    switch (activeSection) {
      case 0:
        return (
          <Animated.View
            style={[
              styles.contentContainer,
              {
                backgroundColor: colors.surface,
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
                shadowColor: isDarkMode ? '#000' : '#000'
              }
            ]}
          >
            <Text style={[styles.contentTitle, { color: colors.text }]}>Choisissez une prière</Text>
            <Text style={[styles.contentDescription, { color: colors.textSecondary }]}>
              Sélectionnez la prière que vous souhaitez apprendre
            </Text>

            <View style={styles.prayerGrid}>
              {prayersData.map((prayerItem) => (
                <TouchableOpacity
                  key={prayerItem.id}
                  style={[
                    styles.prayerCard,
                    {
                      backgroundColor: colors.surface,
                      borderColor: selectedPrayer === prayerItem.name ? prayerItem.color : colors.border,
                      shadowColor: isDarkMode ? '#000' : '#000'
                    },
                    selectedPrayer === prayerItem.name && styles.prayerCardSelected,
                  ]}
                  onPress={() => handlePrayerSelect(prayerItem.name)}
                  activeOpacity={0.8}
                >
                  <View style={[
                    styles.prayerIconContainer,
                    { backgroundColor: prayerItem.color }
                  ]}>
                    {renderPrayerIcon(prayerItem)}
                  </View>
                  <Text style={[
                    styles.prayerName,
                    { color: selectedPrayer === prayerItem.name ? prayerItem.color : colors.text }
                  ]}>
                    {prayerItem.name}
                  </Text>
                  <Text style={[styles.prayerRakat, { color: colors.textSecondary }]}>{prayerItem.rakat} Rakat</Text>
                </TouchableOpacity>
              ))}
            </View>
          </Animated.View>
        );

      case 1:
        return (
          <Animated.View
            style={[
              styles.contentContainer,
              {
                backgroundColor: colors.surface,
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
                shadowColor: isDarkMode ? '#000' : '#000'
              }
            ]}
          >
            <Text style={[styles.contentTitle, { color: colors.text }]}>Informations sur {prayer.title}</Text>

            <View style={[styles.infoCard, { backgroundColor: isDarkMode ? 'rgba(0,0,0,0.2)' : '#F8F9FA' }]}>
              <View style={styles.infoRow}>
                <View style={styles.infoLabelContainer}>
                  <MaterialIcons name="schedule" size={20} color={prayer.color} />
                  <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Heure de prière:</Text>
                </View>
                <Text style={[styles.infoValue, { color: prayer.color }]}>
                  {prayer.time}
                </Text>
              </View>

              <View style={styles.infoRow}>
                <View style={styles.infoLabelContainer}>
                  <MaterialIcons name="repeat" size={20} color={prayer.color} />
                  <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Nombre de Rakat:</Text>
                </View>
                <Text style={[styles.infoValue, { color: prayer.color }]}>
                  {prayer.rakat} Rakat
                </Text>
              </View>

              <View style={styles.infoDescription}>
                <View style={styles.infoLabelContainer}>
                  <MaterialIcons name="description" size={20} color={prayer.color} />
                  <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Description:</Text>
                </View>
                <Text style={[styles.descriptionText, { color: colors.text }]}>
                  {prayer.description}
                </Text>
              </View>
            </View>
          </Animated.View>
        );

      case 2:
        return (
          <Animated.View
            style={[
              styles.contentContainer,
              {
                backgroundColor: colors.surface,
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
                shadowColor: isDarkMode ? '#000' : '#000'
              }
            ]}
          >
            <Text style={[styles.contentTitle, { color: colors.text }]}>Étapes de la prière</Text>

            <View style={styles.stepsContainer}>
              {steps.map((step, index) => (
                <View key={index} style={styles.stepItem}>
                  <View style={[styles.stepNumber, { backgroundColor: prayer.color }]}>
                    <Text style={[styles.stepNumberText, { color: '#FFFFFF' }]}>{index + 1}</Text>
                  </View>
                  <View style={styles.stepContent}>
                    <Text style={[styles.stepText, { color: colors.text }]}>{step}</Text>
                    {index < steps.length - 1 && (
                      <View style={[styles.stepConnector, { backgroundColor: colors.border }]} />
                    )}
                  </View>
                </View>
              ))}
            </View>
          </Animated.View>
        );

      case 3:
        return (
          <Animated.View
            style={[
              styles.contentContainer,
              {
                backgroundColor: colors.surface,
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
                shadowColor: isDarkMode ? '#000' : '#000'
              }
            ]}
          >
            <Text style={[styles.contentTitle, { color: colors.text }]}>Guide Visuel</Text>
            <Text style={[styles.contentDescription, { color: colors.textSecondary }]}>
              Apprenez avec des images étape par étape
            </Text>

            <View style={[styles.guideCard, { backgroundColor: isDarkMode ? 'rgba(0,0,0,0.2)' : '#F8F9FA' }]}>
              <View style={styles.guideIconContainer}>
                <MaterialIcons name="ondemand_video" size={60} color={prayer.color} />
              </View>
              <Text style={[styles.guideTitle, { color: colors.text }]}>
                Guide Visuel pour {prayer.name}
              </Text>
              <Text style={[styles.guideDescription, { color: colors.textSecondary }]}>
                Suivez les instructions visuelles pour maîtriser chaque mouvement de la prière
              </Text>

              <TouchableOpacity
                style={[styles.guideButton, { backgroundColor: prayer.color }]}
                onPress={() => handleStartGuide(prayer.name)}
                activeOpacity={0.8}
              >
                <MaterialIcons name="play-arrow" size={24} color="#FFFFFF" />
                <Text style={[styles.guideButtonText, { color: '#FFFFFF' }]}>
                  Démarrer le Guide Visuel
                </Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        );

      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header Professionnel */}
      <Animated.View
        style={[
          styles.header,
          {
            backgroundColor: colors.primary,
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }
        ]}
      >
        <View style={styles.headerContent}>
          <View style={styles.headerIconContainer}>
            <MaterialIcons name="menu-book" size={28} color="#FFFFFF" />
          </View>
          <View style={styles.headerTextContainer}>
            <Text style={[styles.headerTitle, { color: '#FFFFFF' }]}>Guide des Prières Islamiques</Text>
            <Text style={[styles.headerSubtitle, { color: '#FFFFFF' }]}>Apprentissage structuré et professionnel</Text>
          </View>
        </View>
      </Animated.View>

      {/* Sections horizontales - 4 rectangles visibles sans scroll */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.sectionsContainer}
        contentContainerStyle={styles.sectionsContent}
      >
        {sectionsData.map((section, index) => (
          <SectionCard
            key={section.id}
            section={section}
            index={index}
            isActive={activeSection === index}
            themeColors={colors}
            isDarkMode={isDarkMode}
            onPress={() => {
              setActiveSection(index);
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
                Animated.parallel([
                  Animated.timing(fadeAnim, {
                    toValue: 1,
                    duration: 500,
                    useNativeDriver: true,
                  }),
                  Animated.timing(slideAnim, {
                    toValue: 0,
                    duration: 500,
                    easing: Easing.bezier(0.4, 0, 0.2, 1),
                    useNativeDriver: true,
                  }),
                ]).start();
              });
            }}
          />
        ))}
      </ScrollView>

      {/* Contenu principal avec animations */}
      <ScrollView
        style={styles.mainContent}
        contentContainerStyle={styles.mainContentContainer}
        showsVerticalScrollIndicator={false}
        ref={scrollViewRef}
      >
        {renderContent()}
      </ScrollView>

      {/* Navigation Footer */}
      <View style={[styles.footer, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
        <TouchableOpacity
          style={[styles.navButton, !activeSection && styles.navButtonDisabled]}
          onPress={() => activeSection > 0 && setActiveSection(activeSection - 1)}
          disabled={activeSection === 0}
        >
          <MaterialIcons
            name="chevron-left"
            size={24}
            color={activeSection > 0 ? colors.primary : colors.placeholder}
          />
          <Text style={[
            styles.navButtonText,
            { color: activeSection > 0 ? colors.primary : colors.placeholder }
          ]}>
            Précédent
          </Text>
        </TouchableOpacity>

        <View style={styles.dotsContainer}>
          {sectionsData.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                { backgroundColor: activeSection === index ? sectionsData[index].color : colors.border },
                activeSection === index && styles.dotActive,
              ]}
            />
          ))}
        </View>

        <TouchableOpacity
          style={[styles.navButton, activeSection === 3 && styles.navButtonDisabled]}
          onPress={() => activeSection < 3 && setActiveSection(activeSection + 1)}
          disabled={activeSection === 3}
        >
          <Text style={[
            styles.navButtonText,
            { color: activeSection < 3 ? colors.primary : colors.placeholder }
          ]}>
            Suivant
          </Text>
          <MaterialIcons
            name="chevron-right"
            size={24}
            color={activeSection < 3 ? colors.primary : colors.placeholder}
          />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: LIGHT_GRAY,
  },
  header: {
    // backgroundColor: PRIMARY_COLOR,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: normalize(20),
    fontWeight: '700',
    // color: WHITE,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: normalize(14),
    // color: 'rgba(255,255,255,0.9)',
  },
  sectionsContainer: {
    maxHeight: 100,
    marginTop: 10,
  },
  sectionsContent: {
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  sectionCard: {
    width: SCREEN_WIDTH * 0.45,
    height: 80,
    marginHorizontal: 6,
    borderRadius: 15,
    // backgroundColor: WHITE,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTouchable: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
  },
  sectionIconContainer: {
    marginRight: 12,
  },
  sectionIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionContent: {
    flex: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  sectionNumber: {
    fontSize: normalize(12),
    fontWeight: '600',
    color: '#666',
    marginRight: 6,
  },
  sectionDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  sectionTitle: {
    fontSize: normalize(14),
    fontWeight: '600',
    marginBottom: 2,
  },
  sectionDescription: {
    fontSize: normalize(11),
    // color: '#666',
  },
  sectionArrow: {
    marginLeft: 8,
  },
  mainContent: {
    flex: 1,
  },
  mainContentContainer: {
    padding: 20,
    paddingBottom: 80,
  },
  contentContainer: {
    // backgroundColor: WHITE,
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  contentTitle: {
    fontSize: normalize(22),
    fontWeight: '700',
    // color: SECONDARY_COLOR,
    marginBottom: 8,
  },
  contentDescription: {
    fontSize: normalize(16),
    // color: '#666',
    marginBottom: 25,
    lineHeight: 24,
  },
  prayerGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  prayerCard: {
    width: '48%',
    // backgroundColor: WHITE,
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 2,
    // borderColor: '#E0E0E0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  prayerCardSelected: {
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  prayerIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  prayerName: {
    fontSize: normalize(16),
    fontWeight: '600',
    // color: SECONDARY_COLOR,
  },
  prayerRakat: {
    fontSize: normalize(12),
    // color: '#666',
    marginTop: 4,
  },
  infoCard: {
    borderRadius: 15,
    padding: 15,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  infoLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: normalize(14),
    fontWeight: '600',
    marginLeft: 8,
    // color: '#666',
  },
  infoValue: {
    fontSize: normalize(16),
    fontWeight: 'bold',
  },
  infoDescription: {
    marginTop: 5,
  },
  descriptionText: {
    fontSize: normalize(14),
    // color: SECONDARY_COLOR,
    lineHeight: 22,
    marginTop: 8,
    marginLeft: 28,
  },
  stepsContainer: {
    marginTop: 10,
  },
  stepItem: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  stepNumberText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: normalize(14),
  },
  stepContent: {
    flex: 1,
  },
  stepText: {
    fontSize: normalize(15),
    // color: SECONDARY_COLOR,
    lineHeight: 22,
  },
  stepConnector: {
    position: 'absolute',
    left: -31,
    top: 32,
    width: 2,
    height: 30,
    // backgroundColor: '#E0E0E0',
  },
  guideCard: {
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    // backgroundColor: LIGHT_GRAY,
  },
  guideIconContainer: {
    marginBottom: 15,
  },
  guideTitle: {
    fontSize: normalize(18),
    fontWeight: 'bold',
    // color: SECONDARY_COLOR,
    marginBottom: 8,
    textAlign: 'center',
  },
  guideDescription: {
    fontSize: normalize(14),
    // color: '#666',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 20,
  },
  guideButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  guideButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: normalize(14),
    marginLeft: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    // backgroundColor: WHITE,
    borderTopWidth: 1,
    // borderTopColor: '#E0E0E0',
  },
  navButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },
  navButtonDisabled: {
    opacity: 0.5,
  },
  navButtonText: {
    fontWeight: '600',
    fontSize: normalize(14),
    marginHorizontal: 4,
  },
  dotsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    // backgroundColor: '#E0E0E0',
    marginHorizontal: 4,
  },
  dotActive: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
});
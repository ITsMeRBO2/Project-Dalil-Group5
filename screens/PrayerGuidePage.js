import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  SafeAreaView,
  Platform,
  StatusBar,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';

const { width, height } = Dimensions.get('window');

// Détection du type d'appareil
const isSmallPhone = height < 670; // iPhone SE, petits Android
const isTablet = width >= 768;
const isLargePhone = height >= 812; // iPhone X et plus grands

// Calculs responsive
const responsive = {
  padding: isSmallPhone ? 12 : isTablet ? 24 : 16,
  headerHeight: isSmallPhone ? 60 : isTablet ? 80 : 70,
  imageHeight: isSmallPhone ? height * 0.45 : isTablet ? height * 0.5 : height * 0.55,
  buttonHeight: isSmallPhone ? 45 : isTablet ? 60 : 50,
  buttonWidth: isSmallPhone ? 120 : isTablet ? 160 : 140,
  fontSize: {
    small: isSmallPhone ? 12 : isTablet ? 16 : 14,
    medium: isSmallPhone ? 14 : isTablet ? 18 : 16,
    large: isSmallPhone ? 18 : isTablet ? 24 : 22,
    xlarge: isSmallPhone ? 22 : isTablet ? 28 : 26,
  }
};

// Images par défaut
const defaultImages = {
  fajr: [
    require('../assets/images/fajr/1.png'),
    require('../assets/images/fajr/2.png'),
    require('../assets/images/fajr/3.png'),
    require('../assets/images/fajr/4.png'),
  ],
  dhuhr: [
    require('../assets/images/dhuhr/1.png'),
    require('../assets/images/dhuhr/2.png'),
    require('../assets/images/dhuhr/3.png'),
    require('../assets/images/dhuhr/4.png'),
  ],
  asr: [
    require('../assets/images/asr/1.png'),
    require('../assets/images/asr/2.png'),
    require('../assets/images/asr/3.png'),
    require('../assets/images/asr/4.png'),
  ],
  maghrib: [
    require('../assets/images/maghrib/1.png'),
    require('../assets/images/maghrib/2.png'),
    require('../assets/images/maghrib/3.png'),
    require('../assets/images/maghrib/4.png'),
  ],
  isha: [
    require('../assets/images/isha/1.png'),
    require('../assets/images/isha/2.png'),
    require('../assets/images/isha/3.png'),
    require('../assets/images/isha/4.png'),
  ],
};

export default function PrayerGuidePage({ route, navigation }) {
  const { colors, isDarkMode } = useTheme();
  const { prayerType = 'fajr' } = route.params || {};
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = defaultImages[prayerType] || defaultImages.fajr;
  const currentImage = images[currentImageIndex];

  const prayerNames = {
    fajr: 'Fajr (Aube)',
    dhuhr: 'Dhuhr (Midi)',
    asr: 'Asr (Après-midi)',
    maghrib: 'Maghrib (Coucher)',
    isha: 'Isha (Nuit)',
  };

  const handleNext = () => {
    if (currentImageIndex < images.length - 1) {
      setCurrentImageIndex(currentImageIndex + 1);
    } else {
      setCurrentImageIndex(0);
    }
  };

  const handlePrevious = () => {
    if (currentImageIndex > 0) {
      setCurrentImageIndex(currentImageIndex - 1);
    } else {
      setCurrentImageIndex(images.length - 1);
    }
  };

  const handleImageSelect = (index) => {
    setCurrentImageIndex(index);
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.primary }]}>
      <StatusBar backgroundColor={colors.primary} barStyle="light-content" />

      <View style={[styles.container, { backgroundColor: colors.background }]}>
        {/* En-tête fixe */}
        <View style={[
          styles.header,
          { height: responsive.headerHeight, backgroundColor: colors.primary }
        ]}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={[
              styles.backButtonText,
              { fontSize: responsive.fontSize.medium, color: '#FFFFFF' }
            ]}>
              ←
            </Text>
          </TouchableOpacity>

          <View style={styles.headerCenter}>
            <Text style={[
              styles.headerTitle,
              { fontSize: responsive.fontSize.large, color: '#FFFFFF' }
            ]}>
              {prayerNames[prayerType]}
            </Text>
            <Text style={[
              styles.headerSubtitle,
              { fontSize: responsive.fontSize.small, color: '#FFFFFF' }
            ]}>
              Étape {currentImageIndex + 1}/{images.length}
            </Text>
          </View>

          {/* Espace pour alignement */}
          <View style={styles.headerRight} />
        </View>

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Image principale */}
          <View style={[
            styles.imageContainer,
            {
              height: responsive.imageHeight,
              marginHorizontal: responsive.padding,
              marginTop: responsive.padding,
              backgroundColor: colors.surface,
              shadowColor: isDarkMode ? '#000' : '#000'
            }
          ]}>
            <Image
              source={currentImage}
              style={styles.mainImage}
              resizeMode="contain"
              onError={(error) => console.log('Erreur image:', error)}
            />
          </View>

          {/* Indicateur de progression simple */}
          <View style={[
            styles.progressContainer,
            { marginVertical: isSmallPhone ? 15 : 20 }
          ]}>
            {images.map((_, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.progressDot,
                  {
                    width: isSmallPhone ? 10 : 12,
                    height: isSmallPhone ? 10 : 12,
                    marginHorizontal: isSmallPhone ? 6 : 8,
                    backgroundColor: isDarkMode ? '#555' : '#CCCCCC',
                  },
                  currentImageIndex === index && [
                    styles.progressDotActive,
                    {
                      width: isSmallPhone ? 16 : 18,
                      height: isSmallPhone ? 16 : 18,
                      backgroundColor: colors.primary,
                    }
                  ]
                ]}
                onPress={() => handleImageSelect(index)}
              />
            ))}
          </View>

          {/* Numéro d'étape */}
          <View style={[
            styles.stepContainer,
            { marginBottom: isSmallPhone ? 15 : 25 }
          ]}>
            <View style={[
              styles.stepBadge,
              {
                paddingHorizontal: isSmallPhone ? 20 : 25,
                paddingVertical: isSmallPhone ? 6 : 8,
                backgroundColor: colors.surface,
                shadowColor: isDarkMode ? '#000' : '#000'
              }
            ]}>
              <Text style={[
                styles.stepText,
                { fontSize: responsive.fontSize.medium, color: colors.primary }
              ]}>
                Étape {currentImageIndex + 1}
              </Text>
            </View>
          </View>

          {/* Boutons de navigation */}
          <View style={[
            styles.navigationContainer,
            {
              marginHorizontal: responsive.padding,
              marginBottom: responsive.padding,
            }
          ]}>
            <TouchableOpacity
              style={[
                styles.navButton,
                {
                  height: responsive.buttonHeight,
                  minWidth: responsive.buttonWidth,
                  backgroundColor: isDarkMode ? '#333' : '#E0E0E0',
                }
              ]}
              onPress={handlePrevious}
              activeOpacity={0.7}
            >
              <Text style={[
                styles.navButtonText,
                { fontSize: responsive.fontSize.medium, color: colors.text }
              ]}>
                ◀ Précédent
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.navButton,
                styles.nextButton,
                {
                  height: responsive.buttonHeight,
                  minWidth: responsive.buttonWidth,
                  backgroundColor: colors.primary,
                }
              ]}
              onPress={handleNext}
              activeOpacity={0.7}
            >
              <Text style={[
                styles.navButtonText,
                { fontSize: responsive.fontSize.medium, color: '#333' }
              ]}>
                Suivant ▶
              </Text>
            </TouchableOpacity>
          </View>

          {/* Indication */}
          <View style={styles.hintContainer}>
            <Text style={[
              styles.hintText,
              { fontSize: responsive.fontSize.small, color: colors.textSecondary }
            ]}>
              Touchez les points pour changer d'étape
            </Text>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.2)',
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontWeight: 'bold',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontWeight: 'bold',
    textAlign: 'center',
  },
  headerSubtitle: {
    opacity: 0.9,
    marginTop: 2,
  },
  headerRight: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  imageContainer: {
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    overflow: 'hidden',
  },
  mainImage: {
    width: '100%',
    height: '100%',
    maxWidth: 400,
    maxHeight: 400,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressDot: {
    borderRadius: 6,
  },
  progressDotActive: {
    borderRadius: 9,
  },
  stepContainer: {
    alignItems: 'center',
  },
  stepBadge: {
    borderRadius: 25,
    elevation: 3,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  stepText: {
    fontWeight: 'bold',
  },
  navigationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  navButton: {
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  nextButton: {

  },
  navButtonText: {
    fontWeight: 'bold',
    paddingHorizontal: 10,
  },
  hintContainer: {
    alignItems: 'center',
    paddingTop: 10,
    paddingHorizontal: 20,
  },
  hintText: {
    fontStyle: 'italic',
    textAlign: 'center',
  },
});
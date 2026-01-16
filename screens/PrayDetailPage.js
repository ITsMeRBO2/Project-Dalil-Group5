import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';

const { width, height } = Dimensions.get('window');

// Données détaillées pour chaque prière
const detailedPrayerData = {
  Fajr: {
    steps: [
      {
        step: 1,
        title: 'Intention (Niyyah)',
        arabic: 'نَوَيْتُ أَنْ أُصَلِّيَ صَلَاةَ الْفَجْرِ',
        french: 'Je compte accomplir la prière de l\'aube (Fajr)',
        description: 'Formulez cette intention dans votre cœur en vous levant pour prier.',
        icon: '💖',
      },
      {
        step: 2,
        title: 'Takbirat al-Ihram',
        arabic: 'اللهُ أَكْبَرُ',
        french: 'Allah est le plus Grand',
        description: 'Levez les mains au niveau des épaules ou des oreilles en disant "Allahu Akbar".',
        icon: '🙌',
      },
      {
        step: 3,
        title: 'Récitation d\'Al-Fatiha',
        arabic: 'بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ...',
        french: 'Au nom d\'Allah, le Tout Miséricordieux, le Très Miséricordieux...',
        description: 'Récitez complètement la sourate Al-Fatiha. C\'est obligatoire dans chaque rakat.',
        icon: '📖',
      },
      {
        step: 4,
        title: 'Récitation d\'une Sourate',
        arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ',
        french: 'Dis: "Il est Allah, Unique"',
        description: 'Récitez une sourate courte comme Al-Ikhlas ou Al-Falaq après Al-Fatiha.',
        icon: '📜',
      },
      {
        step: 5,
        title: 'Ruku\' (Inclinaison)',
        arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ',
        french: 'Gloire à mon Seigneur, le Très Grand',
        description: 'Inclinez-vous en gardant le dos droit. Dites la formule 3 fois.',
        icon: '🙇',
      },
      {
        step: 6,
        title: 'Sujud (Prosternation)',
        arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَى',
        french: 'Gloire à mon Seigneur, le Très Haut',
        description: 'Prosternez-vous avec le front, le nez, les mains, les genoux et les orteils touchant le sol.',
        icon: '🕌',
      },
      {
        step: 7,
        title: 'Tashahhud',
        arabic: 'التَّحِيَّاتُ لِلَّهِ...',
        french: 'Les salutations sont à Allah...',
        description: 'Asseyez-vous et récitez le Tashahhud après la deuxième rakat.',
        icon: '💬',
      },
      {
        step: 8,
        title: 'Salam',
        arabic: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللهِ',
        french: 'Que la paix et la miséricorde d\'Allah soient sur vous',
        description: 'Tournez la tête à droite puis à gauche en prononçant le salam.',
        icon: '↪️',
      },
    ],
    notes: [
      'Fajr consiste en 2 rakat obligatoires',
      'La récitation est à voix audible',
      'Il y a 2 rakat sunnah avant les obligatoires',
      'Ne retardez pas Fajr jusqu\'à l\'apparition du soleil',
    ],
  },
  Dhuhr: {
    steps: [
      {
        step: 1,
        title: '4 Rakat Obligatoires',
        arabic: '',
        french: '',
        description: 'Dhuhr consiste en 4 rakat obligatoires avec récitation silencieuse.',
        icon: '4️⃣',
      },
      {
        step: 2,
        title: 'Sunnah avant Dhuhr',
        arabic: '',
        french: '',
        description: 'Il est recommandé de prier 4 rakat sunnah avant les obligatoires.',
        icon: '☀️',
      },
      {
        step: 3,
        title: 'Récitation dans les 2 Premières Rakat',
        arabic: 'بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ',
        french: 'Au nom d\'Allah...',
        description: 'Dans les deux premières rakat, récitez Al-Fatiha puis une sourate.',
        icon: '📖',
      },
      {
        step: 4,
        title: 'Récitation dans les 2 Dernières Rakat',
        arabic: 'بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ',
        french: 'Au nom d\'Allah...',
        description: 'Dans les deux dernières rakat, récitez seulement Al-Fatiha.',
        icon: '📖',
      },
      {
        step: 5,
        title: 'Tashahhud du Milieu',
        arabic: 'التَّحِيَّاتُ لِلَّهِ',
        french: 'Les salutations sont à Allah',
        description: 'Après la deuxième rakat, asseyez-vous pour le premier Tashahhud.',
        icon: '💬',
      },
      {
        step: 6,
        title: 'Tashahhud Final',
        arabic: 'التَّحِيَّاتُ لِلَّهِ وَالصَّلَوَاتُ...',
        french: 'Les salutations sont à Allah ainsi que les prières...',
        description: 'Après la quatrième rakat, récitez le Tashahhud complet.',
        icon: '💬',
      },
      {
        step: 7,
        title: 'Sunnah après Dhuhr',
        arabic: '',
        french: '',
        description: 'Il est recommandé de prier 2 rakat sunnah après les obligatoires.',
        icon: '🌙',
      },
    ],
    notes: [
      '4 rakat obligatoires',
      '4 rakat sunnah avant (fortement recommandé)',
      '2 rakat sunnah après',
      'La récitation est silencieuse',
    ],
  },
  Asr: {
    steps: [
      {
        step: 1,
        title: '4 Rakat Obligatoires',
        arabic: '',
        french: '',
        description: 'Asr consiste en 4 rakat obligatoires similaires à Dhuhr.',
        icon: '4️⃣',
      },
      {
        step: 2,
        title: 'Heure d\'Asr',
        arabic: '',
        french: '',
        description: 'Asr commence lorsque l\'ombre d\'un objet est égale à sa taille.',
        icon: '⏰',
      },
      {
        step: 3,
        title: 'Récitation Silencieuse',
        arabic: 'بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ',
        french: 'Au nom d\'Allah...',
        description: 'Toute la récitation se fait silencieusement.',
        icon: '🔇',
      },
      {
        step: 4,
        title: 'Importance de la Ponctualité',
        arabic: '',
        french: '',
        description: 'Ne retardez pas Asr jusqu\'à ce que le soleil devienne jaune.',
        icon: '⚠️',
      },
    ],
    notes: [
      '4 rakat obligatoires',
      'Pas de sunnah spécifique avant ou après',
      'Ne pas retarder cette prière',
      'La récitation est toujours silencieuse',
    ],
  },
  Maghrib: {
    steps: [
      {
        step: 1,
        title: '3 Rakat Obligatoires',
        arabic: '',
        french: '',
        description: 'Maghrib consiste en 3 rakat obligatoires.',
        icon: '3️⃣',
      },
      {
        step: 2,
        title: 'Récitation Audible',
        arabic: 'بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ',
        french: 'Au nom d\'Allah...',
        description: 'Dans les deux premières rakat, la récitation est audible.',
        icon: '🔊',
      },
      {
        step: 3,
        title: 'Troisième Rakat',
        arabic: 'بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ',
        french: 'Au nom d\'Allah...',
        description: 'Dans la troisième rakat, récitez seulement Al-Fatiha.',
        icon: '📖',
      },
      {
        step: 4,
        title: 'Sunnah après Maghrib',
        arabic: '',
        french: '',
        description: 'Il est recommandé de prier 2 rakat sunnah après les obligatoires.',
        icon: '🌙',
      },
    ],
    notes: [
      '3 rakat obligatoires',
      '2 rakat sunnah après',
      'La récitation est audible dans les premières rakat',
      'Ne pas retarder cette prière',
    ],
  },
  Isha: {
    steps: [
      {
        step: 1,
        title: '4 Rakat Obligatoires',
        arabic: '',
        french: '',
        description: 'Isha consiste en 4 rakat obligatoires.',
        icon: '4️⃣',
      },
      {
        step: 2,
        title: 'Récitation Audible puis Silencieuse',
        arabic: 'بِسْمِ اللهِ الرَّحْمَنِ الرَّحِيمِ',
        french: 'Au nom d\'Allah...',
        description: 'Les deux premières rakat sont audibles, les deux dernières silencieuses.',
        icon: '🔊🔇',
      },
      {
        step: 3,
        title: 'Witr après Isha',
        arabic: '',
        french: '',
        description: 'Il est recommandé de prier le Witr (1 ou 3 rakat) après Isha.',
        icon: '⭐',
      },
      {
        step: 4,
        title: 'Sunnah après Isha',
        arabic: '',
        french: '',
        description: 'Il est recommandé de prier 2 rakat sunnah après les obligatoires.',
        icon: '🌙',
      },
    ],
    notes: [
      '4 rakat obligatoires',
      '2 rakat sunnah après',
      'Witr après Isha est fortement recommandé',
      'Peut être priée jusqu\'à minuit',
    ],
  },
};

export default function PrayDetailPage({ route, navigation }) {
  const { colors, isDarkMode } = useTheme();
  const { prayerType } = route.params;
  const prayer = detailedPrayerData[prayerType];

  if (!prayer) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.text }}>Prière non trouvée</Text>
      </View>
    );
  }

  const renderStep = (step) => {
    return (
      <View key={step.step} style={[styles.stepCard, { backgroundColor: colors.surface, shadowColor: isDarkMode ? '#000' : '#000' }]}>
        <View style={styles.stepHeader}>
          <View style={[styles.stepNumberContainer, { backgroundColor: colors.primary }]}>
            <Text style={[styles.stepNumber, { color: '#FFFFFF' }]}>{step.step}</Text>
          </View>
          <Text style={[styles.stepTitle, { color: colors.text }]}>{step.title}</Text>
          <Text style={styles.stepIcon}>{step.icon}</Text>
        </View>

        {step.arabic ? (
          <View style={[styles.arabicContainer, { backgroundColor: isDarkMode ? '#2C2C2C' : '#F8F8F8' }]}>
            <Text style={[styles.arabicText, { color: colors.text }]}>{step.arabic}</Text>
          </View>
        ) : null}

        {step.french ? (
          <Text style={[styles.frenchText, { color: isDarkMode ? '#CCC' : '#444' }]}>{step.french}</Text>
        ) : null}

        <Text style={[styles.stepDescription, { color: colors.textSecondary }]}>{step.description}</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar backgroundColor={colors.primary} barStyle="light-content" />
      {/* En-tête fixe */}
      <View style={[styles.header, { backgroundColor: colors.primary }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={[styles.backButtonText, { color: '#FFFFFF' }]}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={[styles.headerTitle, { color: '#FFFFFF' }]}>
            {prayerType === 'Fajr' ? 'Fajr' :
              prayerType === 'Dhuhr' ? 'Dhuhr' :
                prayerType === 'Asr' ? 'Asr' :
                  prayerType === 'Maghrib' ? 'Maghrib' : 'Isha'}
          </Text>
          <Text style={[styles.headerSubtitle, { color: '#FFFFFF' }]}>Guide pas à pas</Text>
        </View>
      </View>

      {/* Contenu scrollable */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Introduction */}
        <View style={[styles.introCard, { backgroundColor: colors.surface, shadowColor: isDarkMode ? '#000' : '#000' }]}>
          <Text style={styles.introIcon}>ℹ️</Text>
          <Text style={[styles.introText, { color: colors.textSecondary }]}>
            Suivez ces étapes pour accomplir correctement la prière. Prenez votre temps et concentrez-vous sur chaque mouvement et récitation.
          </Text>
        </View>

        {/* Étapes de la prière */}
        <View style={styles.stepsContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>👣</Text>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Étapes de la Prière</Text>
          </View>

          {prayer.steps.map(renderStep)}
        </View>

        {/* Notes importantes */}
        <View style={[
          styles.notesCard,
          {
            backgroundColor: isDarkMode ? '#3E2723' : '#FFF9E6',
            borderColor: isDarkMode ? '#FF6F00' : '#FFE082'
          }
        ]}>
          <View style={styles.notesHeader}>
            <Text style={styles.notesIcon}>⚠️</Text>
            <Text style={[styles.notesTitle, { color: '#FF9800' }]}>Notes Importantes</Text>
          </View>

          {prayer.notes.map((note, index) => (
            <View key={index} style={styles.noteItem}>
              <Text style={styles.noteIcon}>✓</Text>
              <Text style={[styles.noteText, { color: colors.textSecondary }]}>{note}</Text>
            </View>
          ))}
        </View>

        {/* Conseils supplémentaires */}
        <View style={[styles.tipsCard, { backgroundColor: colors.surface, shadowColor: isDarkMode ? '#000' : '#000' }]}>
          <Text style={[styles.tipsTitle, { color: colors.text }]}>Conseils pour une Meilleure Prière</Text>

          <View style={styles.tipItem}>
            <Text style={[styles.tipIcon, { color: colors.primary }]}>✅</Text>
            <Text style={[styles.tipText, { color: colors.textSecondary }]}>
              Comprenez la signification de ce que vous récitez
            </Text>
          </View>

          <View style={styles.tipItem}>
            <Text style={[styles.tipIcon, { color: colors.primary }]}>✅</Text>
            <Text style={[styles.tipText, { color: colors.textSecondary }]}>
              Priez avec humilité et conscience de la présence d'Allah
            </Text>
          </View>

          <View style={styles.tipItem}>
            <Text style={[styles.tipIcon, { color: colors.primary }]}>✅</Text>
            <Text style={[styles.tipText, { color: colors.textSecondary }]}>
              Évitez de vous précipiter dans les mouvements
            </Text>
          </View>

          <View style={styles.tipItem}>
            <Text style={[styles.tipIcon, { color: colors.primary }]}>✅</Text>
            <Text style={[styles.tipText, { color: colors.textSecondary }]}>
              Faites vos ablutions correctement avant chaque prière
            </Text>
          </View>

          <View style={styles.tipItem}>
            <Text style={[styles.tipIcon, { color: colors.primary }]}>✅</Text>
            <Text style={[styles.tipText, { color: colors.textSecondary }]}>
              Apprenez progressivement, ne vous découragez pas
            </Text>
          </View>
        </View>

        {/* Espace en bas */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: '#F5F5F5',
  },
  header: {
    // backgroundColor: PRIMARY_COLOR,
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    elevation: 5,
  },
  backButton: {
    marginRight: 15,
  },
  backButtonText: {
    fontSize: 24,
    // color: WHITE,
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    // color: WHITE,
  },
  headerSubtitle: {
    fontSize: 14,
    // color: WHITE,
    opacity: 0.9,
    marginTop: 5,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 30,
  },
  introCard: {
    flexDirection: 'row',
    // backgroundColor: WHITE,
    borderRadius: 15,
    padding: 15,
    marginBottom: 20,
    alignItems: 'center',
    elevation: 2,
  },
  introIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  introText: {
    flex: 1,
    fontSize: 14,
    // color: '#666',
    lineHeight: 20,
  },
  stepsContainer: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionIcon: {
    fontSize: 22,
    marginRight: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    // color: BLACK,
  },
  stepCard: {
    // backgroundColor: WHITE,
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    elevation: 3,
  },
  stepHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  stepNumberContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    // backgroundColor: PRIMARY_COLOR,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  stepNumber: {
    // color: WHITE,
    fontWeight: 'bold',
    fontSize: 16,
  },
  stepTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: 'bold',
    // color: BLACK,
  },
  stepIcon: {
    fontSize: 24,
  },
  arabicContainer: {
    // backgroundColor: '#F8F8F8',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
  },
  arabicText: {
    fontSize: 18,
    // color: BLACK,
    textAlign: 'right',
    lineHeight: 28,
  },
  frenchText: {
    fontSize: 14,
    // color: '#444',
    fontStyle: 'italic',
    marginBottom: 10,
    lineHeight: 20,
  },
  stepDescription: {
    fontSize: 14,
    // color: '#666',
    lineHeight: 20,
  },
  notesCard: {
    // backgroundColor: '#FFF9E6',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    // borderColor: '#FFE082',
  },
  notesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  notesIcon: {
    fontSize: 22,
    marginRight: 10,
  },
  notesTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    // color: '#FF9800',
  },
  noteItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  noteIcon: {
    fontSize: 16,
    color: '#4CAF50',
    marginRight: 10,
    marginTop: 2,
  },
  noteText: {
    flex: 1,
    fontSize: 14,
    // color: '#666',
    lineHeight: 20,
  },
  tipsCard: {
    // backgroundColor: WHITE,
    borderRadius: 15,
    padding: 20,
    elevation: 3,
    marginBottom: 20,
  },
  tipsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    // color: BLACK,
    marginBottom: 15,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  tipIcon: {
    fontSize: 18,
    // color: PRIMARY_COLOR,
    marginRight: 10,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    // color: '#666',
    lineHeight: 20,
  },
  bottomSpacing: {
    height: 20,
  },
});
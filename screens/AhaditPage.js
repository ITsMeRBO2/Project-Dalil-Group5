import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

const { width } = Dimensions.get('window');

// Données des Hadiths (authentiques)
const hadithData = [
  {
    id: 1,
    arabic: 'إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى',
    french: 'Les actions ne valent que par leurs intentions et chacun n\'a que ce qu\'il a eu l\'intention de faire.',
    source: 'Bukhari & Muslim',
    tafsir: 'Ce hadith est fondamental en Islam. Il enseigne que la valeur de toute action dépend de l\'intention qui la sous-tend. Une bonne action avec une mauvaise intention devient mauvaise, et inversement. L\'intention purifie les actions et les rend acceptables auprès d\'Allah.',
  },
  {
    id: 2,
    arabic: 'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',
    french: 'Que celui qui croit en Allah et au Jour Dernier dise du bien ou qu\'il se taise.',
    source: 'Bukhari & Muslim',
    tafsir: 'Ce hadith souligne l\'importance de surveiller sa langue. Le croyant doit s\'assurer que ses paroles sont bénéfiques ou utiles. Parler sans nécessité ou dire du mal peut mener à de graves péchés. Le silence est souvent préférable quand on n\'a rien de bon à dire.',
  },
  {
    id: 3,
    arabic: 'لاَ يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ',
    french: 'Aucun de vous ne croit vraiment tant qu\'il n\'aime pas pour son frère ce qu\'il aime pour lui-même.',
    source: 'Bukhari & Muslim',
    tafsir: 'Ce hadith définit la fraternité islamique authentique. La vraie foi implique de souhaiter le bien pour les autres musulmans comme on le souhaite pour soi-même. Cela inclut leur succès, leur bonheur et leur bien-être, sans jalousie ni envie.',
  },
  {
    id: 4,
    arabic: 'اتَّقِ اللَّهِ حَيْثُمَا كُنْتَ، وَأَتْبِعِ السَّيِّئَةَ الْحَسَنَةَ تَمْحُهَا، وَخَالِقِ النَّاسَ بِخُلُقٍ حَسَنٍ',
    french: 'Crains Allah où que tu sois, fais suivre la mauvaise action par une bonne qui l\'effacera et comporte-toi avec les gens de la meilleure manière.',
    source: 'Tirmidhi',
    tafsir: 'Ce hadith donne trois conseils essentiels: 1) Conscience permanente d\'Allah, 2) Se repentir immédiatement après un péché en faisant de bonnes actions, 3) Avoir un bon comportement envers les gens. Le bon caractère est une partie importante de la foi.',
  },
  {
    id: 5,
    arabic: 'الرَّاحِمُونَ يَرْحَمُهُمُ الرَّحْمَنُ، ارْحَمُوا مَنْ فِي الأَرْضِ يَرْحَمْكُمْ مَنْ فِي السَّمَاءِ',
    french: 'Les miséricordieux, le Tout Miséricordieux leur fera miséricorde. Soyez miséricordieux envers ceux qui sont sur terre, Celui qui est au ciel vous fera miséricorde.',
    source: 'Tirmidhi',
    tafsir: 'Ce hadith établit un lien direct entre notre comportement envers les créatures et la miséricorde d\'Allah envers nous. La miséricorde n\'est pas limitée aux humains mais s\'étend à tous les êtres vivants. C\'est une caractéristique fondamentale du croyant.',
  },

];

export default function AhaditPage() {
  const { colors, isDarkMode } = useTheme();

  const [selectedHadith, setSelectedHadith] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleTafsirPress = (hadith) => {
    setSelectedHadith(hadith);
    setModalVisible(true);
  };

  const renderHadithCard = (hadith, index) => {
    const translateY = fadeAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [50 * (index + 1), 0],
    });

    return (
      <Animated.View
        key={hadith.id}
        style={[
          styles.hadithCard,
          {
            backgroundColor: colors.surface,
            opacity: fadeAnim,
            transform: [{ translateY }],
            shadowColor: isDarkMode ? '#000' : '#000'
          },
        ]}
      >
        <View style={[styles.hadithNumber, { backgroundColor: colors.primary }]}>
          <Text style={[styles.hadithNumberText, { color: '#FFFFFF' }]}>{hadith.id}</Text>
        </View>

        <View style={styles.hadithContent}>
          <Text style={[styles.arabicText, { color: colors.text }]}>{hadith.arabic}</Text>
          <View style={[styles.separator, { backgroundColor: colors.border }]} />
          <Text style={[styles.frenchText, { color: colors.textSecondary }]}>{hadith.french}</Text>

          <View style={styles.sourceContainer}>
            <Ionicons name="book" size={14} color={colors.textTertiary} />
            <Text style={[styles.sourceText, { color: colors.textTertiary }]}>Source: {hadith.source}</Text>
          </View>

          <TouchableOpacity
            style={[styles.tafsirButton, { borderColor: colors.primary }]}
            onPress={() => handleTafsirPress(hadith)}
            activeOpacity={0.8}
          >
            <Ionicons name="book-open" size={18} color={colors.primary} />
            <Text style={[styles.tafsirButtonText, { color: colors.primary }]}>Tafsir</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* En-tête */}
      <View style={[styles.header, { backgroundColor: colors.primary }]}>
        <View style={styles.headerContent}>
          <Ionicons name="book" size={28} color="#FFFFFF" />
          <Text style={[styles.headerTitle, { color: '#FFFFFF' }]}>Ahadith Authentiques</Text>
          <Text style={[styles.headerSubtitle, { color: '#FFFFFF' }]}>
            Paroles du Prophète ﷺ
          </Text>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.infoBox, { backgroundColor: colors.surface, shadowColor: isDarkMode ? '#000' : '#000' }]}>
          <Ionicons name="information-circle" size={24} color={colors.primary} />
          <Text style={[styles.infoText, { color: colors.textSecondary }]}>
            Ces hadiths sont authentiques et proviennent des collections de Bukhari, Muslim et Tirmidhi.
          </Text>
        </View>

        {hadithData.map((hadith, index) => renderHadithCard(hadith, index))}
      </ScrollView>

      {/* Modal pour le Tafsir */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.surface }]}>
            <View style={[styles.modalHeader, { borderBottomColor: colors.border }]}>
              <Text style={[styles.modalTitle, { color: colors.text }]}>Explication du Hadith</Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setModalVisible(false)}
              >
                <Ionicons name="close" size={24} color={colors.text} />
              </TouchableOpacity>
            </View>

            {selectedHadith && (
              <ScrollView style={styles.modalBody}>
                <Text style={[styles.modalArabic, { color: colors.text }]}>{selectedHadith.arabic}</Text>
                <Text style={[styles.modalFrench, { color: colors.textSecondary }]}>{selectedHadith.french}</Text>
                <View style={[styles.modalSeparator, { backgroundColor: colors.primary }]} />
                <Text style={[styles.modalTafsirTitle, { color: colors.primary }]}>Explication (Tafsir):</Text>
                <Text style={[styles.modalTafsir, { color: colors.text }]}>{selectedHadith.tafsir}</Text>

                <View style={[styles.modalSource, { backgroundColor: isDarkMode ? '#333' : '#F0F0F0' }]}>
                  <Ionicons name="bookmark" size={16} color={colors.primary} />
                  <Text style={[styles.modalSourceText, { color: colors.textSecondary }]}>
                    Source: {selectedHadith.source}
                  </Text>
                </View>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 50,
    paddingBottom: 30,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.27,
    shadowRadius: 4.65,
  },
  headerContent: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 14,
    opacity: 0.9,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  infoBox: {
    flexDirection: 'row',
    padding: 15,
    borderRadius: 15,
    marginBottom: 20,
    alignItems: 'center',
    elevation: 2,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  infoText: {
    flex: 1,
    marginLeft: 10,
    fontSize: 14,
    lineHeight: 20,
  },
  hadithCard: {
    borderRadius: 15,
    marginBottom: 16,
    elevation: 3,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    overflow: 'hidden',
    flexDirection: 'row',
  },
  hadithNumber: {
    width: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  hadithNumberText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  hadithContent: {
    flex: 1,
    padding: 15,
  },
  arabicText: {
    fontSize: 18,
    textAlign: 'right',
    lineHeight: 28,
    marginBottom: 10,
  },
  separator: {
    height: 1,
    marginVertical: 10,
  },
  frenchText: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 15,
  },
  sourceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  sourceText: {
    fontSize: 12,
    marginLeft: 5,
    fontStyle: 'italic',
  },
  tafsirButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 2,
  },
  tafsirButtonText: {
    fontWeight: 'bold',
    marginLeft: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  closeButton: {
    padding: 5,
  },
  modalBody: {
    padding: 20,
  },
  modalArabic: {
    fontSize: 20,
    textAlign: 'right',
    lineHeight: 30,
    marginBottom: 15,
  },
  modalFrench: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 15,
  },
  modalSeparator: {
    height: 1,
    marginVertical: 15,
  },
  modalTafsirTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  modalTafsir: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 20,
  },
  modalSource: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderRadius: 10,
  },
  modalSourceText: {
    fontSize: 14,
    marginLeft: 8,
  },
});
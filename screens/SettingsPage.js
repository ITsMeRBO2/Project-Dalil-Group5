import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  TouchableOpacity,
  ScrollView,
  Switch,
  Alert,
  Image,
  LayoutAnimation,
  Platform,
  UIManager,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const { width } = Dimensions.get('window');

export default function SettingsPage({ navigation }) {
  const { isDarkMode, toggleTheme, colors } = useTheme();
  const { logout } = useAuth();

  const [notifications, setNotifications] = useState(false); // Always false for now
  const [hijriDate, setHijriDate] = useState(true);
  const [expandedSection, setExpandedSection] = useState(null);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const toggleSection = (sectionTitle) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpandedSection(expandedSection === sectionTitle ? null : sectionTitle);
  };

  const handleNotificationsPress = () => {
    toggleSection('Notifications de prière');
  };

  const handleDarkModeToggle = () => {
    toggleTheme();
  };

  const handleHijriDateToggle = () => {
    setHijriDate(previousState => !previousState);
  };

  const handleLogout = () => {
    Alert.alert(
      'Déconnexion',
      'Êtes-vous sûr de vouloir vous déconnecter ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Se déconnecter',
          style: 'destructive',
          onPress: async () => {
            await logout();
            navigation.replace('Login');
          }
        }
      ]
    );
  };

  const renderSettingItem = (iconName, title, description, action, isSwitch = false, value = false, color = colors.primary, renderContent = null) => {
    const isExpanded = expandedSection === title;

    return (
      <View style={[styles.settingItemContainer, { backgroundColor: colors.surface }]}>
        <TouchableOpacity
          style={styles.settingItem}
          // If it's a switch WITHOUT content (like Hijri), disable row click to let Switch handle it cleanly
          // If it's a switch WITH content (Notification), allow row click to toggle content
          onPress={(isSwitch && !renderContent) ? null : () => {
            if (renderContent) {
              toggleSection(title);
            } else if (action) {
              action();
            }
          }}
          activeOpacity={0.7}
        >
          <View style={[styles.settingIconContainer, { backgroundColor: color + '15' }]}>
            <Ionicons name={iconName} size={22} color={color} />
          </View>

          <View style={styles.settingContent}>
            <Text style={[styles.settingTitle, { color: colors.text }]}>{title}</Text>
            {description ? (
              <Text style={[styles.settingDescription, { color: colors.textSecondary }]}>{description}</Text>
            ) : null}
          </View>

          {isSwitch ? (
            <Switch
              value={value}
              onValueChange={renderContent ? () => toggleSection(title) : action}
              trackColor={{ false: '#E0E0E0', true: colors.primary + '80' }}
              thumbColor={value ? colors.primary : '#FFFFFF'}
            />
          ) : (
            <Ionicons
              name={isExpanded ? "chevron-down" : "chevron-forward"}
              size={20}
              color={colors.textSecondary} // Using textSecondary specifically for chevron
            />
          )}
        </TouchableOpacity>

        {isExpanded && renderContent && (
          <View style={[styles.expandedContent, { backgroundColor: isDarkMode ? colors.background : '#FBFCFD', borderTopColor: colors.border }]}>
            {renderContent()}
          </View>
        )}
      </View>
    );
  };

  const renderNotificationWarning = () => (
    <View style={[styles.warningContainer, { backgroundColor: colors.warningBackground }]}>
      <Text style={[styles.warningText, { color: colors.warningText }]}>
        Cette fonctionnalité n'est pas encore disponible et sera bientôt là.
      </Text>
      <TouchableOpacity
        onPress={() => setExpandedSection(null)}
        style={styles.closeWarningButton}
      >
        <Ionicons name="close-circle" size={24} color="#FF3B30" />
      </TouchableOpacity>
    </View>
  );

  const renderFAQContent = () => (
    <View style={styles.faqContainer}>
      <View style={styles.faqItem}>
        <Text style={[styles.faqQuestion, { color: colors.text }]}>Q: Comment utiliser l'application ?</Text>
        <Text style={[styles.faqAnswer, { color: colors.textSecondary }]}>R: Naviguez via le menu en bas pour accéder aux différentes sections (Salat, Adkar, ChatBot).</Text>
      </View>
      <View style={styles.faqItem}>
        <Text style={[styles.faqQuestion, { color: colors.text }]}>Q: Les horaires sont-ils précis ?</Text>
        <Text style={[styles.faqAnswer, { color: colors.textSecondary }]}>R: Oui, basés sur la méthode de calcul sélectionnée et votre localisation.</Text>
      </View>
    </View>
  );

  const renderContactContent = () => (
    <View style={styles.infoContent}>
      <Text style={[styles.infoText, { color: colors.text }]}>Email : Dalil.support@gmail.com</Text>
    </View>
  );

  const renderRateContent = () => (
    <View style={styles.infoContent}>
      <Text style={[styles.infoText, { color: colors.text }]}> Merci de nous donner 5 étoiles sur le store ! ⭐⭐⭐⭐⭐</Text>
    </View>
  );

  const renderAboutContent = () => (
    <View style={styles.infoContent}>
      <Text style={[styles.infoText, { color: colors.text }]}>Application Dalil pour la communauté musulmane, développée avec soin.</Text>
    </View>
  );

  const renderPrivacyContent = () => (
    <View style={styles.infoContent}>
      <Text style={[styles.infoText, { color: colors.text }]}>Vos données sont sécurisées et ne sont jamais partagées avec des tiers.</Text>
    </View>
  );

  const renderTeamContent = () => {
    const teamMembers = [
      { name: 'Rahil', surname: 'IBRAHIM', color: '#FF9F43', image: require('../assets/images/rahil.png') },
      { name: 'Zakaria', surname: 'ELYOUBI', color: '#5F27CD', image: require('../assets/images/zakaria1.png') },
      { name: 'ZAKARIA', surname: 'TALBAOUI', color: '#2C3A47', image: require('../assets/images/zakaria2.png') },
      { name: 'BATOUL', surname: 'ELGAMIRI', color: '#0984e3', image: require('../assets/images/batoul.png') },
    ];

    return (
      <View style={styles.teamContainer}>
        {teamMembers.map((member, index) => (
          <View key={index} style={[styles.teamMember, { backgroundColor: colors.surface, shadowColor: isDarkMode ? '#000' : '#000' }]}>
            <Image
              source={member.image}
              style={styles.teamMemberAvatar}
              resizeMode="contain"
            />
            <Text style={[styles.memberName, { color: colors.text }]}>{member.name}</Text>
            <Text style={[styles.memberSurname, { color: colors.textSecondary }]}>{member.surname}</Text>
          </View>
        ))}
      </View>
    );
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim, backgroundColor: colors.background }]}>
      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Paramètres</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Version Logo Card */}
        <View style={[styles.versionCard, { backgroundColor: colors.surface }]}>
          <Image
            source={require('../assets/images/s.png')}
            style={styles.versionLogo}
            resizeMode="contain"
          />
          <View style={styles.versionContent}>
            <Text style={[styles.versionTitle, { color: colors.text }]}>Islamic Prayer Guide</Text>
            <Text style={[styles.versionNumber, { color: colors.primary }]}>Version 1.2.0.1</Text>
            <Text style={[styles.versionDescription, { color: colors.textSecondary }]}>
              Application officielle
            </Text>
          </View>
        </View>

        {/* Préférences */}
        <View style={styles.sectionContainer}>
          <Text style={[styles.sectionHeader, { color: colors.textSecondary }]}>PRÉFÉRENCES</Text>
          <View style={[styles.section, { backgroundColor: colors.surface }]}>
            {renderSettingItem(
              'notifications-outline',
              'Notifications de prière',
              'Recevoir des rappels pour les prières',
              handleNotificationsPress,
              true,
              notifications, // Always false
              '#FF9F43',
              renderNotificationWarning
            )}

            <View style={[styles.separator, { backgroundColor: colors.separator }]} />

            {renderSettingItem(
              'moon-outline',
              'Afficher date Hijriya',
              'Afficher la date islamique dans l\'accueil',
              handleHijriDateToggle,
              true,
              hijriDate,
              '#5F27CD'
            )}

            <View style={[styles.separator, { backgroundColor: colors.separator }]} />

            {renderSettingItem(
              'contrast-outline',
              'Mode Sombre',
              'Activer l\'interface sombre',
              handleDarkModeToggle,
              true,
              isDarkMode,
              '#2C3A47'
            )}
          </View>
        </View>

        {/* Support */}
        <View style={styles.sectionContainer}>
          <Text style={[styles.sectionHeader, { color: colors.textSecondary }]}>SUPPORT</Text>
          <View style={[styles.section, { backgroundColor: colors.surface }]}>
            {renderSettingItem(
              'help-circle-outline',
              'Aide & FAQ',
              'Questions fréquemment posées',
              null,
              false,
              false,
              '#0984e3',
              renderFAQContent
            )}

            <View style={[styles.separator, { backgroundColor: colors.separator }]} />

            {renderSettingItem(
              'mail-outline',
              'Nous contacter',
              'Envoyez-nous vos suggestions',
              null,
              false,
              false,
              '#e17055',
              renderContactContent
            )}

            <View style={[styles.separator, { backgroundColor: colors.separator }]} />

            {renderSettingItem(
              'star-outline',
              'Évaluer l\'application',
              'Donnez votre avis sur le store',
              null,
              false,
              false,
              '#fdcb6e',
              renderRateContent
            )}
          </View>
        </View>

        {/* À propos */}
        <View style={styles.sectionContainer}>
          <Text style={[styles.sectionHeader, { color: colors.textSecondary }]}>À PROPOS</Text>
          <View style={[styles.section, { backgroundColor: colors.surface }]}>
            {renderSettingItem(
              'information-circle-outline',
              'À propos de l\'application',
              'Informations',
              null,
              false,
              false,
              '#6c5ce7',
              renderAboutContent
            )}

            <View style={[styles.separator, { backgroundColor: colors.separator }]} />

            {renderSettingItem(
              'shield-checkmark-outline',
              'Politique de confidentialité',
              null,
              null,
              false,
              false,
              '#00b894',
              renderPrivacyContent
            )}

            <View style={[styles.separator, { backgroundColor: colors.separator }]} />

            {renderSettingItem(
              'people-outline',
              'Team Developers',
              'L\'équipe derrière le projet',
              null,
              false,
              false,
              '#636e72',
              renderTeamContent
            )}
          </View>
        </View>


        {/* Déconnexion */}
        <View style={styles.logoutContainer}>
          <TouchableOpacity
            style={[styles.logoutButton, { backgroundColor: '#FF3B30' }]}
            onPress={handleLogout}
          >
            <Ionicons name="log-out-outline" size={24} color="#FFFFFF" style={{ marginRight: 10 }} />
            <Text style={styles.logoutText}>Se déconnecter</Text>
          </TouchableOpacity>
          <Text style={[styles.copyrightText, { color: colors.textSecondary }]}>
            © 2024 Islamic Prayer Guide. All rights reserved.
          </Text>
        </View>

      </ScrollView>
    </Animated.View >
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: '#F2F2F7', // Handled by dynamic style
  },
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    // backgroundColor: '#FFFFFF', // Handled by dynamic style
    borderBottomWidth: 1,
    // borderBottomColor: '#E5E5EA', // Handled by dynamic style
  },
  headerTitle: {
    fontSize: 34,
    fontWeight: 'bold',
    // color: BLACK, // Handled by dynamic style
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  versionCard: {
    flexDirection: 'row',
    // backgroundColor: WHITE, // Handled by dynamic style
    borderRadius: 12,
    padding: 20,
    marginBottom: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  versionLogo: {
    width: 60,
    height: 60,
    borderRadius: 12,
    marginRight: 16,
  },
  versionContent: {
    flex: 1,
  },
  versionTitle: {
    fontSize: 18,
    fontWeight: '700',
    // color: BLACK, // Handled by dynamic style
    marginBottom: 4,
  },
  versionNumber: {
    fontSize: 15,
    // color: PRIMARY_COLOR, // Handled by dynamic style
    fontWeight: '600',
    marginBottom: 2,
  },
  versionDescription: {
    fontSize: 13,
    // color: TEXT_GRAY, // Handled by dynamic style
  },
  sectionContainer: {
    marginBottom: 24,
  },
  sectionHeader: {
    fontSize: 13,
    fontWeight: '600',
    // color: TEXT_GRAY, // Handled by dynamic style
    marginBottom: 8,
    marginLeft: 12,
    textTransform: 'uppercase',
  },
  section: {
    // backgroundColor: WHITE, // Handled by dynamic style
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  settingItemContainer: {
    // backgroundColor: WHITE, // Handled by dynamic style
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    minHeight: 56,
  },
  separator: {
    height: 1,
    // backgroundColor: '#F0F0F0', // Handled by dynamic style
    marginLeft: 60,
  },
  settingIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    // color: BLACK, // Handled by dynamic style
    fontWeight: '500',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 12,
    // color: TEXT_GRAY, // Handled by dynamic style
    marginTop: 1,
  },
  expandedContent: {
    padding: 16,
    paddingLeft: 20,
    // backgroundColor: '#FBFCFD', // Handled by dynamic style
    borderTopWidth: 1,
    // borderTopColor: '#F0F0F0', // Handled by dynamic style
  },
  warningContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // backgroundColor: '#FFF4E5', // Handled by dynamic style
    padding: 12,
    borderRadius: 8,
  },
  warningText: {
    flex: 1,
    // color: '#804000', // Handled by dynamic style
    fontSize: 13,
    marginRight: 10,
  },
  closeWarningButton: {
    padding: 4,
  },
  faqContainer: {
    gap: 12,
  },
  faqItem: {
    marginBottom: 8,
  },
  faqQuestion: {
    fontSize: 14,
    fontWeight: '600',
    // color: BLACK, // Handled by dynamic style
    marginBottom: 4,
  },
  faqAnswer: {
    fontSize: 13,
    // color: TEXT_GRAY, // Handled by dynamic style
    lineHeight: 18,
  },
  infoContent: {
    paddingVertical: 8,
  },
  infoText: {
    fontSize: 14,
    // color: BLACK, // Handled by dynamic style
    lineHeight: 20,
  },
  teamContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    paddingTop: 8,
  },
  teamMember: {
    width: '48%',
    alignItems: 'center',
    marginBottom: 16,
    padding: 16,
    // backgroundColor: WHITE, // Handled by dynamic style
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  teamMemberAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 8,
  },
  memberName: {
    fontSize: 14,
    fontWeight: '600',
    // color: BLACK, // Handled by dynamic style
  },
  memberSurname: {
    fontSize: 12,
    // color: TEXT_GRAY, // Handled by dynamic style
  },
  logoutContainer: {
    marginTop: 20,
    marginBottom: 20,
    alignItems: 'center',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    paddingVertical: 15,
    borderRadius: 12,
    shadowColor: '#FF3B30',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
    marginBottom: 20,
  },
  logoutText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  copyrightText: {
    fontSize: 12,
    textAlign: 'center',
  },
});
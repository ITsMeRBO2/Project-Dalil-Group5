import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Animated,
  Dimensions,
  Keyboard,
  ScrollView,
  Image,
} from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { BlurView } from 'expo-blur';
import { Alert } from 'react-native';

const { width } = Dimensions.get('window');

// Base de connaissances du chatbot
const knowledgeBase = [
  {
    question: 'donne moi nbr salat par jour',
    answer: 'Il y a 5 prières obligatoires par jour : Fajr, Dhuhr, Asr, Maghrib, Isha.',
  },
  {
    question: 'quelles sont les 5 prières',
    answer: 'Les 5 prières quotidiennes sont : Fajr (l\'aube), Dhuhr (midi), Asr (après-midi), Maghrib (coucher du soleil), Isha (nuit).',
  },
  {
    question: 'comment faire wudu',
    answer: 'Le wudu (ablutions) : 1. Intention 2. Dire Bismillah 3. Laver les mains 3 fois 4. Rincer la bouche 3 fois 5. Laver le visage 3 fois 6. Laver les bras 7. Passer les mains sur la tête 8. Laver les pieds.',
  },
  {
    question: 'qu est ce que le tawhid',
    answer: 'Le Tawhid est l\'unicité d\'Allah. C\'est le fondement de l\'Islam.',
  },
  {
    question: 'quels sont les piliers de l islam',
    answer: 'Les 5 piliers : 1. Shahada 2. Salat 3. Zakat 4. Sawm 5. Hajj.',
  },
  {
    question: 'bonjour',
    answer: 'Assalamu alaykum ! Comment puis-je vous aider ?',
  },
  {
    question: 'merci',
    answer: 'Wa iyyak ! Qu\'Allah vous récompense.',
  },
  {
    question: 'wa ta fin',
    answer: 'feeen abro',
  },
];

export default function ChatBotPage() {
  const { colors, isDarkMode } = useTheme();
  const { isChatbotUnlocked, unlockChatbotFeature, points } = useAuth();

  const handleUnlock = async () => {
    if (points < 10) {
      Alert.alert('Points insuffisants', `Vous avez ${points} points. Il vous faut 10 points pour débloquer le chatbot.`);
      return;
    }

    Alert.alert(
      'Débloquer le Chatbot',
      `Voulez-vous dépenser 10 points pour débloquer l'assistant à vie ? (Solde actuel: ${points})`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Payer 10 pts',
          onPress: async () => {
            const success = await unlockChatbotFeature();
            if (success) {
              Alert.alert('Félicitations ! 🎉', 'L\'assistant est débloqué à vie.');
            } else {
              Alert.alert('Erreur', 'Une erreur est survenue.');
            }
          }
        }
      ]
    );
  };

  const [messages, setMessages] = useState([
    {
      id: 1,
      text: 'Assalamu alaykum ! Je suis votre assistant islamique. Posez-moi vos questions.',
      isUser: false,
      time: '12:00',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const flatListRef = useRef(null);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const findAnswer = (question) => {
    const lowerQuestion = question.toLowerCase();

    const exactMatch = knowledgeBase.find(item =>
      item.question.toLowerCase() === lowerQuestion
    );
    if (exactMatch) return exactMatch.answer;

    for (const item of knowledgeBase) {
      const keywords = item.question.toLowerCase().split(' ');
      const hasKeyword = keywords.some(keyword =>
        lowerQuestion.includes(keyword)
      );
      if (hasKeyword) return item.answer;
    }

    return 'Désolé, je n\'ai pas compris. Essayez: "nbr salat", "wudu", "piliers islam", etc.';
  };

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      text: inputText,
      isUser: true,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    setTimeout(() => {
      const answer = findAnswer(inputText);
      const botMessage = {
        id: messages.length + 2,
        text: answer,
        isUser: false,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages(prev => [...prev, botMessage]);
      setIsLoading(false);

      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }, 1000);

    Keyboard.dismiss();
  };

  const renderMessage = ({ item }) => {
    return (
      <Animated.View
        style={[
          styles.messageContainer,
          {
            alignSelf: item.isUser ? 'flex-end' : 'flex-start',
            opacity: fadeAnim,
          },
        ]}
      >
        <View
          style={[
            styles.messageBubble,
            {
              backgroundColor: item.isUser ? colors.primary : (isDarkMode ? '#333' : '#E8F5E9'),
            },
          ]}
        >
          <Text
            style={[
              styles.messageText,
              {
                color: item.isUser ? '#FFFFFF' : colors.text,
              },
            ]}
          >
            {item.text}
          </Text>
        </View>
        <Text style={[styles.messageTime, { color: colors.textSecondary }]}>{item.time}</Text>
      </Animated.View>
    );
  };

  const renderQuickQuestions = () => {
    const quickQuestions = [
      'Nbr prières par jour?',
      'Comment faire wudu?',
      'Piliers de l\'Islam',
    ];

    return (
      <View style={styles.quickQuestionsContainer}>
        <Text style={[styles.quickQuestionsTitle, { color: colors.textSecondary }]}>Questions rapides:</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.quickQuestionsScroll}
          contentContainerStyle={styles.quickQuestionsContent}
        >
          {quickQuestions.map((question, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.quickQuestionButton, { backgroundColor: colors.surface, shadowColor: isDarkMode ? '#000' : '#000' }]}
              onPress={() => setInputText(question.replace('?', ''))}
            >
              <Text style={[styles.quickQuestionText, { color: colors.primary }]}>{question}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={90}
    >
      {/* Paywall Overlay */}


      {/* En-tête */}
      <View style={[styles.header, { backgroundColor: colors.primary }]}>
        <View style={styles.headerContent}>
          <Image source={require('../assets/images/s.png')} style={styles.headerLogo} />
          <Text style={[styles.headerTitle, { color: '#FFFFFF' }]}>Assistant Islamique</Text>
          <Text style={[styles.headerSubtitle, { color: '#FFFFFF' }]}>Posez vos questions</Text>
        </View>
      </View>

      {/* Liste des messages */}
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id.toString()}
        style={styles.messagesList}
        contentContainerStyle={styles.messagesContent}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
        ListHeaderComponent={renderQuickQuestions}
      />

      {/* Indicateur de chargement */}
      {isLoading && (
        <View style={styles.loadingContainer}>
          <Text style={[styles.loadingText, { color: colors.textSecondary }]}>L'assistant écrit...</Text>
        </View>
      )}

      {/* Zone de saisie */}
      <View style={[styles.inputContainer, { backgroundColor: colors.surface, borderTopColor: colors.border }]}>
        <TextInput
          style={[styles.input, { backgroundColor: colors.inputBackground, color: colors.text, borderColor: colors.border }]}
          placeholder="Posez votre question ici..."
          placeholderTextColor={colors.placeholder}
          value={inputText}
          onChangeText={setInputText}
          multiline
          maxLength={500}
        />
        <TouchableOpacity
          style={[
            styles.sendButton,
            { backgroundColor: inputText.trim() ? colors.primary : colors.border },
          ]}
          onPress={handleSend}
          disabled={!inputText.trim()}
        >
          <Text style={styles.sendButtonText}>➤</Text>
        </TouchableOpacity>
      </View>

      {/* Paywall Overlay - Placed at bottom to cover header */}
      {
        !isChatbotUnlocked && (
          <View style={[styles.paywallOverlay, { backgroundColor: isDarkMode ? 'rgba(0,0,0,0.5)' : 'rgba(255,255,255,0.5)' }]}>
            <BlurView intensity={20} style={StyleSheet.absoluteFill} tint={isDarkMode ? 'dark' : 'light'} />
            <View style={[styles.paywallContent, { backgroundColor: isDarkMode ? 'rgba(0,0,0,0.9)' : 'rgba(255,255,255,0.95)' }]}>
              <Text style={[styles.paywallTitle, { color: colors.primary }]}>🔓 Débloquer l'Assistant</Text>
              <Text style={[styles.paywallText, { color: colors.text }]}>
                Accédez à l'assistant islamique illimité pour poser toutes vos questions.
              </Text>
              <Text style={[styles.paywallPrice, { color: colors.secondary }]}>Coût : 10 Points</Text>
              <TouchableOpacity
                style={[styles.paywallButton, { backgroundColor: colors.primary }]}
                onPress={handleUnlock}
              >
                <Text style={styles.paywallButtonText}>Payer 10 Pts</Text>
              </TouchableOpacity>
              <Text style={[styles.paywallBalance, { color: colors.textSecondary }]}>Votre solde : {points} pts</Text>
            </View>
          </View>
        )
      }
    </KeyboardAvoidingView >
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: '#F5F5F5', // Handled dynamic
  },
  header: {
    // backgroundColor: PRIMARY_COLOR, // Handled dynamic
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 16,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    elevation: 5,
  },
  headerContent: {
    alignItems: 'center',
  },
  headerLogo: {
    width: 60,
    height: 60,
    marginBottom: 5,
    resizeMode: 'contain',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    // color: WHITE,
    marginTop: 10,
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 14,
    // color: WHITE,
    opacity: 0.9,
  },
  messagesList: {
    flex: 1,
  },
  messagesContent: {
    padding: 16,
    paddingBottom: 20,
  },
  quickQuestionsContainer: {
    marginBottom: 20,
  },
  quickQuestionsTitle: {
    fontSize: 14,
    // color: '#666',
    marginBottom: 10,
    fontWeight: 'bold',
  },
  quickQuestionsScroll: {
    flexDirection: 'row',
  },
  quickQuestionsContent: {
    paddingRight: 16,
  },
  quickQuestionButton: {
    // backgroundColor: WHITE,
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    elevation: 2,
  },
  quickQuestionText: {
    // color: PRIMARY_COLOR,
    fontSize: 12,
    fontWeight: 'bold',
  },
  messageContainer: {
    maxWidth: '80%',
    marginBottom: 15,
  },
  messageBubble: {
    padding: 12,
    borderRadius: 18,
    borderBottomLeftRadius: 4,
    elevation: 2,
  },
  messageText: {
    fontSize: 14,
    lineHeight: 20,
  },
  messageTime: {
    fontSize: 10,
    // color: '#999',
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  loadingText: {
    fontSize: 12,
    // color: '#666',
    fontStyle: 'italic',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 16,
    // backgroundColor: WHITE,
    borderTopWidth: 1,
    // borderTopColor: '#E0E0E0',
    alignItems: 'flex-end',
  },
  input: {
    flex: 1,
    // backgroundColor: '#F5F5F5',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 12,
    maxHeight: 100,
    fontSize: 14,
    // color: BLACK,
    marginRight: 10,
    borderWidth: 1,
    // borderColor: '#E0E0E0',
  },
  sendButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
  sendButtonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  paywallOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 10, // Higher than header
  },
  paywallContent: {
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
    zIndex: 1001,
    width: '85%',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  paywallTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  paywallText: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 24,
  },
  paywallPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 25,
  },
  paywallButton: {
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 30,
    marginBottom: 15,
    elevation: 3,
  },
  paywallButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  paywallBalance: {
    fontSize: 14,
  }
});
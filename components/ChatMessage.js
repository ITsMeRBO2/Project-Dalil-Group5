import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const PRIMARY_COLOR = '#00A86B';
const WHITE = '#FFFFFF';
const BLACK = '#000000';

export default function ChatMessage({ message, isUser }) {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.container,
        {
          alignSelf: isUser ? 'flex-end' : 'flex-start',
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }],
        },
      ]}
    >
      {!isUser && (
        <View style={styles.botIcon}>
          <Ionicons name="chatbubble" size={16} color={PRIMARY_COLOR} />
        </View>
      )}
      
      <View
        style={[
          styles.bubble,
          {
            backgroundColor: isUser ? PRIMARY_COLOR : '#E8F5E9',
            borderBottomRightRadius: isUser ? 4 : 18,
            borderBottomLeftRadius: isUser ? 18 : 4,
          },
        ]}
      >
        <Text
          style={[
            styles.text,
            {
              color: isUser ? WHITE : BLACK,
            },
          ]}
        >
          {message.text}
        </Text>
      </View>
      
      <View style={styles.timeContainer}>
        <Text style={styles.time}>{message.time}</Text>
        {isUser && (
          <Ionicons 
            name={message.read ? 'checkmark-done' : 'checkmark'} 
            size={12} 
            color="#999" 
            style={styles.readIcon}
          />
        )}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    maxWidth: '80%',
    marginBottom: 15,
  },
  botIcon: {
    position: 'absolute',
    left: -25,
    top: 5,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: WHITE,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  bubble: {
    padding: 12,
    borderRadius: 18,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  text: {
    fontSize: 14,
    lineHeight: 20,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  time: {
    fontSize: 10,
    color: '#999',
  },
  readIcon: {
    marginLeft: 4,
  },
});
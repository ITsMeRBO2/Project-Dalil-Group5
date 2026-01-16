import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');
const PRIMARY_COLOR = '#00A86B';
const WHITE = '#FFFFFF';
const BLACK = '#000000';

export default function HadithCard({ hadith, index, onTafsirPress }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      delay: index * 100,
      useNativeDriver: true,
    }).start();
  }, []);

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.98,
      tension: 100,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      tension: 100,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  const translateY = scaleAnim.interpolate({
    inputRange: [0.98, 1],
    outputRange: [1, 0],
  });

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fadeAnim,
          transform: [
            { scale: scaleAnim },
            { translateY: translateY },
          ],
        },
      ]}
    >
      <View style={styles.numberContainer}>
        <Text style={styles.number}>{hadith.id}</Text>
      </View>
      
      <View style={styles.content}>
        <Text style={styles.arabicText}>{hadith.arabic}</Text>
        
        <View style={styles.separator} />
        
        <Text style={styles.frenchText}>{hadith.french}</Text>
        
        <View style={styles.sourceContainer}>
          <Ionicons name="book" size={14} color="#666" />
          <Text style={styles.sourceText}>Source: {hadith.source}</Text>
        </View>
        
        <TouchableOpacity
          style={styles.tafsirButton}
          onPress={() => onTafsirPress(hadith)}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          activeOpacity={0.8}
        >
          <Ionicons name="book-open" size={18} color={PRIMARY_COLOR} />
          <Text style={styles.tafsirButtonText}>Tafsir</Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: WHITE,
    borderRadius: 15,
    marginBottom: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
    overflow: 'hidden',
    flexDirection: 'row',
  },
  numberContainer: {
    backgroundColor: PRIMARY_COLOR,
    width: 50,
    justifyContent: 'center',
    alignItems: 'center',
  },
  number: {
    color: WHITE,
    fontSize: 20,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 15,
  },
  arabicText: {
    fontSize: 18,
    color: BLACK,
    textAlign: 'right',
    lineHeight: 28,
    marginBottom: 10,
  },
  separator: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginVertical: 10,
  },
  frenchText: {
    fontSize: 16,
    color: '#333',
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
    color: '#666',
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
    borderColor: PRIMARY_COLOR,
  },
  tafsirButtonText: {
    color: PRIMARY_COLOR,
    fontWeight: 'bold',
    marginLeft: 8,
  },
});
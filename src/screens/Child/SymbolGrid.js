import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const SymbolGrid = () => {
  const navigation = useNavigation();

  // Placeholder symbols - you'll load these from SQLite
  const symbols = [
    { id: 1, label: 'Water', emoji: '💧' },
    { id: 2, label: 'Food', emoji: '🍎' },
    { id: 3, label: 'Bathroom', emoji: '🚽' },
    { id: 4, label: 'Sleep', emoji: '😴' },
    { id: 5, label: 'Happy', emoji: '😊' },
    { id: 6, label: 'Sad', emoji: '😢' },
    { id: 7, label: 'Angry', emoji: '😠' },
    { id: 8, label: 'Help', emoji: '🆘' },
  ];

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.grid}>
        {symbols.map(symbol => (
          <TouchableOpacity key={symbol.id} style={styles.symbolCard}>
            <Text style={styles.symbolEmoji}>{symbol.emoji}</Text>
            <Text style={styles.symbolLabel}>{symbol.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      
      <TouchableOpacity 
        style={styles.sosButton}
        onPress={() => navigation.navigate('SOSAlert')}
      >
        <Text style={styles.sosText}>🆘 SOS</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
  },
  symbolCard: {
    width: '23%',
    aspectRatio: 1,
    backgroundColor: 'white',
    margin: '1%',
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  symbolEmoji: {
    fontSize: 40,
    marginBottom: 5,
  },
  symbolLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
  },
  sosButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#FF4444',
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },
  sosText: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
});

export default SymbolGrid;
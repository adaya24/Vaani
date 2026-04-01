import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

const ClassProfile = ({ navigation }) => {
  const students = [
    { name: 'Emma W.', progress: 75 },
    { name: 'Liam C.', progress: 82 },
    { name: 'Sophia R.', progress: 68 },
    { name: 'Noah W.', progress: 91 },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Teacher Dashboard</Text>
      
      <View style={styles.card}>
        <Text style={styles.cardTitle}>👩‍🏫 My Class</Text>
        {students.map((student, index) => (
          <View key={index} style={styles.studentItem}>
            <Text style={styles.studentName}>• {student.name}</Text>
            <View style={styles.studentProgressBar}>
              <View style={[styles.studentProgressFill, { width: `${student.progress}%` }]} />
              <Text style={styles.studentProgressText}>{student.progress}%</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>📖 Meltdown Response Guide</Text>
        <Text style={styles.guideItem}>1️⃣ Stay calm and speak softly</Text>
        <Text style={styles.guideItem}>2️⃣ Reduce sensory input (lights, noise)</Text>
        <Text style={styles.guideItem}>3️⃣ Provide a quiet, safe space</Text>
        <Text style={styles.guideItem}>4️⃣ Use visual supports and simple language</Text>
        <Text style={styles.guideItem}>5️⃣ Wait patiently and avoid demands</Text>
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>View Weekly Observations</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5F5F5',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#555',
  },
  studentItem: {
    marginBottom: 12,
  },
  studentName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginBottom: 4,
  },
  studentProgressBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 10,
  },
  studentProgressFill: {
    height: 6,
    backgroundColor: '#FF9800',
    borderRadius: 3,
    marginRight: 8,
  },
  studentProgressText: {
    fontSize: 11,
    color: '#FF9800',
    fontWeight: 'bold',
  },
  guideItem: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    lineHeight: 20,
  },
  button: {
    backgroundColor: '#FF9800',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 20,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ClassProfile;
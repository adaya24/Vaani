import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const { width, height } = Dimensions.get('window');

const ThreeDoorScreen = () => {
  const navigation = useNavigation();

  const doors = [
    { id: 'child', title: 'Child', color: '#4CAF50', icon: '👧', route: 'ChildMode' },
    { id: 'parent', title: 'Parent', color: '#2196F3', icon: '👩', route: 'ParentMode' },
    { id: 'teacher', title: 'Teacher', color: '#FF9800', icon: '👨‍🏫', route: 'TeacherMode' }
  ];

  const handleDoorPress = (door) => {
    navigation.navigate(door.route);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Vaani</Text>
      <Text style={styles.subtitle}>Choose your door</Text>
      
      <View style={styles.doorsContainer}>
        {doors.map((door) => (
          <TouchableOpacity
            key={door.id}
            style={[styles.door, { backgroundColor: door.color }]}
            onPress={() => handleDoorPress(door)}
          >
            <Text style={styles.doorIcon}>{door.icon}</Text>
            <Text style={styles.doorTitle}>{door.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
    marginBottom: 50,
  },
  doorsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingHorizontal: 20,
  },
  door: {
    width: width * 0.25,
    height: width * 0.25,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  doorIcon: {
    fontSize: 50,
    marginBottom: 10,
  },
  doorTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
});

export default ThreeDoorScreen;
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { AppProvider } from './src/store/AppContext';
import ThreeDoorScreen from './src/screens/entry/ThreeDoorScreen';
import ChildProfileSetup from './src/screens/entry/ChildProfileSetup';
import SymbolGrid from './src/screens/Child/SymbolGrid';
import Dashboard from './src/screens/Parent/Dashboard';
import ClassProfile from './src/screens/Teacher/ClassProfile';

const Stack = createStackNavigator();

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="ThreeDoor">
          <Stack.Screen 
            name="ThreeDoor" 
            component={ThreeDoorScreen} 
            options={{ headerShown: false }}
          />
          <Stack.Screen 
            name="ChildProfileSetup" 
            component={ChildProfileSetup} 
            options={{ title: 'Create Profile' }}
          />
          <Stack.Screen 
            name="ChildMode" 
            component={SymbolGrid} 
            options={{ title: 'Child Mode' }}
          />
          <Stack.Screen 
            name="ParentMode" 
            component={Dashboard} 
            options={{ title: 'Parent Mode' }}
          />
          <Stack.Screen 
            name="TeacherMode" 
            component={ClassProfile} 
            options={{ title: 'Teacher Mode' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </AppProvider>
  );
}
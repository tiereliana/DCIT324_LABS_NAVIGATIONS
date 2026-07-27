import 'react-native-gesture-handler';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ProfileProvider } from './navigation/ProfileContext';
import RootStack from './navigation/RootStack';

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ProfileProvider>
        <RootStack />
      </ProfileProvider>
    </GestureHandlerRootView>
  );
}

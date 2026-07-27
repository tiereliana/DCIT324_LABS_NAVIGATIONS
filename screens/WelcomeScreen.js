import React from 'react';
import { Button, SafeAreaView, StyleSheet, Text, View } from 'react-native';

const WelcomeScreen = ({ navigation }) => {
    
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Campus Connect</Text>
      <Text style={styles.subtitle}>A student app for campus news, courses, events, and profile management.</Text>
      <View style={styles.buttonBox}>
        <Button title='Get Started' onPress={() => navigation.navigate('Main')} />
            
      </View>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 28, marginBottom: 12 },
  subtitle: { fontSize: 16, textAlign: 'center', marginBottom: 24 },
  buttonBox: { width: '70%' },
});

export default WelcomeScreen;
import React from 'react';
import { SafeAreaView, StyleSheet, Text } from 'react-native';

const AboutScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Campus Connect</Text>
      <Text style={styles.text}>A simple student app for campus announcements, courses, timetable, and profile updates.</Text>
      <Text style={styles.subheading}>Student</Text>
      <Text style={styles.text}>Juliana — 22032091</Text>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  heading: { fontSize: 24, marginBottom: 10 },
  subheading: { fontSize: 18, marginTop: 20, marginBottom: 4 },
  text: { fontSize: 16, lineHeight: 22 },
});

export default AboutScreen;
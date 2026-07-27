import React from 'react';
import { Button, SafeAreaView, StyleSheet, Text, View } from 'react-native';

const EventDetailsScreen = ({ navigation, route }) => {
  const { title, date, description } = route.params || {};

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>{title || 'Event Details'}</Text>
      <Text style={styles.label}>Date</Text>
      <Text style={styles.value}>{date}</Text>
      <Text style={styles.label}>Description</Text>
      <Text style={styles.value}>{description}</Text>
      <View style={styles.buttonBox}>
        <Button title='Back' onPress={() => navigation.goBack()} />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  heading: { fontSize: 24, marginBottom: 18 },
  label: { fontSize: 14, color: '#555', marginTop: 10 },
  value: { fontSize: 16, marginTop: 4 },
  buttonBox: { marginTop: 24, width: '40%' },
});

export default EventDetailsScreen;
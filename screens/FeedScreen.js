import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

const events = [
  { id: '1', title: 'Campus Welcome Day', description: 'Meet new students and clubs.', time: '10:00 AM' },
  { id: '2', title: 'Library Workshop', description: 'Research skills and resources.', time: '2:00 PM' },
  { id: '3', title: 'Career Fair', description: 'Connect with employers.', time: '4:00 PM' },
];

const FeedScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Campus Feed</Text>
      <FlatList
        data={events}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() => navigation.navigate('EventDetails', item)}
          >
            <Text style={styles.eventTitle}>{item.title}</Text>
            <Text style={styles.eventTime}>{item.time}</Text>
          </Pressable>
        )}
      />
    </View>
  );
};

export default FeedScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 16,
  },
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },
  eventTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  eventTime: {
    marginTop: 8,
    color: '#666',
  },
});

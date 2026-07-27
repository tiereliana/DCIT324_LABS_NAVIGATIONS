import React, { useContext } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { ProfileContext } from '../navigation/ProfileContext';

const ProfileScreen = ({ navigation }) => {
  const { profile } = useContext(ProfileContext);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.field}>Name: {profile.name}</Text>
      <Text style={styles.field}>Email: {profile.email}</Text>
      <Text style={styles.field}>Course: {profile.course}</Text>
      <Button title="Edit Profile" onPress={() => navigation.navigate('EditProfile')} />
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 26,
    marginBottom: 16,
    fontWeight: '700',
  },
  field: {
    fontSize: 16,
    marginBottom: 8,
  },
});

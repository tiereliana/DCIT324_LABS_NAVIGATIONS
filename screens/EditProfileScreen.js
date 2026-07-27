import React, { useState } from 'react';
import { Button, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { useProfile } from '../navigation/ProfileContext';


const EditProfileScreen = ({ navigation, route }) => {
  const { updateProfile } = useProfile();
  const { name = '', bio = '', programme = '' } = route.params || {};
  const [currentName, setCurrentName] = useState(name);
  const [currentProgramme, setCurrentProgramme] = useState(programme);
  const [currentBio, setCurrentBio] = useState(bio);

  const handleSave = () => {
    updateProfile({ name: currentName, programme: currentProgramme, bio: currentBio });
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        <Text style={styles.heading}>Edit Profile</Text>
        <Text style={styles.label}>Name</Text>
        <TextInput style={styles.input} value={currentName} onChangeText={setCurrentName} />
        <Text style={styles.label}>Programme</Text>
        <TextInput style={styles.input} value={currentProgramme} onChangeText={setCurrentProgramme} />
        <Text style={styles.label}>Bio</Text>
        <TextInput
          style={[styles.input, styles.multiline]}
          value={currentBio}
          onChangeText={setCurrentBio}
          multiline
        />
        <View style={styles.buttonBox}>
          <Button title='Save' onPress={handleSave} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  heading: { fontSize: 24, marginBottom: 20 },
  label: { fontSize: 14, marginBottom: 6 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginBottom: 16 },
  multiline: { minHeight: 100, textAlignVertical: 'top' },
  buttonBox: { marginTop: 10, width: '50%' },
});

export default EditProfileScreen;


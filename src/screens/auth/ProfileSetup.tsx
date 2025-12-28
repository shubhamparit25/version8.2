import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const ProfileSetup = () => {
  return (
    <View style={styles.container}>
      <Text>Profile Setup Screen</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default ProfileSetup;

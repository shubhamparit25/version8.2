import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import FocusAwareStatusBar from './FocusAwareStatusBar';
import globalStyle from '../styles/globalStyle';
import Colors from '../constants/Colors';

const CommonTopBar = ({ name, withBorder = true }) => {
  const navigation = useNavigation();

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <View style={[globalStyle.CommonTopBarContainer, withBorder && { borderBottomWidth: 1 }]}>
      <FocusAwareStatusBar barStyle="dark-content" backgroundColor={Colors.commonBgColor} />
      <View style={styles.headerWrapper}>
        <TouchableOpacity style={styles.backArrow} onPress={handleBack}>
          <Text style={{ fontSize: 20 }}>←</Text>
        </TouchableOpacity>
        <Text style={globalStyle.sixteen700Text}>{name}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  backArrow: {
    marginRight: 10,
  },
});

export default CommonTopBar;

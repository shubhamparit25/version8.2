import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useAppDispatch } from '../../redux/hooks';
import { logOut } from '../../redux/authSlice';
import CommonTopBar from '../../shared/CommonTopBar';
import globalStyle from '../../styles/globalStyle';
import Colors from '../../constants/Colors';

const Settings = () => {
  const dispatch = useAppDispatch();

  const handleLogout = () => {
    dispatch(logOut());
  };

  return (  
    <View style={globalStyle.screenContainer}>
      <CommonTopBar name="Settings" />
      <ScrollView style={globalStyle.screenContainerInner}>
        <Text style={globalStyle.sixteen700Text}>Settings Screen</Text>
        <TouchableOpacity style={globalStyle.updateProfileBtn} onPress={handleLogout}>
          <Text style={globalStyle.btnText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default Settings;

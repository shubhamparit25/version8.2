// SendOtp.tsx

import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Image, Dimensions, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAppDispatch } from '../../redux/hooks';
import { login } from '../../redux/authSlice';
import FocusAwareStatusBar from '../../shared/FocusAwareStatusBar';
import globalStyle from '../../styles/globalStyle';
import Colors from '../../constants/Colors';

const { width, height } = Dimensions.get('window'); 
const PADDING_PERCENTAGE = 0.17;

const SendOtp = () => {
  const [phone, setPhone] = useState('');
  const navigation = useNavigation();
  const dispatch = useAppDispatch();

  const handleSendOtp = () => {
    console.log(`Sending OTP to: ${phone}`); 
    
    navigation.navigate('VerifyOtp' as never); 
  };

  return (
    <View style={globalStyle.screenContainer}>
      <FocusAwareStatusBar barStyle="dark-content" backgroundColor={Colors.white} /> 
      
      <View style={styles.contentContainer}>
        <View style={styles.logoContainer}>
          <Image 
            source={require('../../assets/img/box.png')}
            style={styles.logoImage} 
            resizeMode="contain"
          />
        </View>

        <Text style={styles.title}>Delivery Partner</Text>
        <Text style={styles.subtitle}>Sign in to manage your deliveries</Text>

        <View style={styles.formCard}>
          <Text style={styles.phoneLabel}>Phone Number</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Enter 10-digit mobile number"
            placeholderTextColor={Colors.cardLable}
            keyboardType="numeric"
            value={phone}
            onChangeText={setPhone}
            maxLength={10}
          />
          
          <TouchableOpacity 
            style={[styles.sendOtpButton, phone.length !== 10 && styles.disabledButton]}
            onPress={handleSendOtp}
            disabled={phone.length !== 10}
          >
            <Text style={styles.sendOtpText}>Send OTP</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.agreementText}>
          By continuing, you agree to our Terms of Service
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
    alignItems: 'center',
    paddingTop: height * PADDING_PERCENTAGE, 
    paddingHorizontal: 30,
    backgroundColor: Colors.white,
  },
  logoContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.mainColor,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  logoImage: {
    width: 30,
    height: 30,
    tintColor: Colors.white,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.black,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.cardColor,
    marginBottom: 40,
  },
  formCard: {
    width: width - 60,
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 20,
    paddingBottom: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 8,
    marginBottom: 20,
  },
  phoneLabel: {
    fontSize: 15,
    color: Colors.cardColor,
    marginBottom: 10,
    fontWeight: '500',
  },
  textInput: {
    height: 50,
    borderColor: Colors.mainColor,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    color: Colors.black,
    marginBottom: 20,
  },
  sendOtpButton: {
    backgroundColor: Colors.mainColor,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabledButton: {
    backgroundColor: Colors.cardColor, 
  },
  sendOtpText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: '700',
  },
  agreementText: {
    fontSize: 14,
    color: Colors.cardColor,
    textAlign: 'center',
    fontWeight: '500',
    paddingHorizontal: 10,
  },
});

export default SendOtp;
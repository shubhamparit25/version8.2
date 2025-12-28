// VerifyOtp.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Image, Dimensions, TouchableOpacity, Alert } from 'react-native';
import { useNavigation, CommonActions } from '@react-navigation/native';
import { useAppDispatch } from '../../redux/hooks';
import { login } from '../../redux/authSlice';
import FocusAwareStatusBar from '../../shared/FocusAwareStatusBar';
import globalStyle from '../../styles/globalStyle';
import Colors from '../../constants/Colors';

const { width, height } = Dimensions.get('window');
const PADDING_PERCENTAGE = 0.16; 

const VALID_OTP = '111111'; 

const VerifyOtp = () => {
  const [otp, setOtp] = useState('');
  const navigation = useNavigation();
  const dispatch = useAppDispatch();

  const handleVerifyOtp = () => {
    if (otp !== VALID_OTP) {
        Alert.alert('Error', 'Invalid OTP. Please enter 111111.');
        return;
    }

    const EXPIRY_SECONDS = 86400;
    const loginData = {
      token: 'actual-user-token',
      exp: Math.floor(Date.now() / 1000) + EXPIRY_SECONDS,
    };
    
    dispatch(login(loginData));

    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'BottomTabs' }],
      })
    );
  };

  const handleChangePhone = () => {
    navigation.goBack();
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
          <Text style={styles.otpLabel}>Enter OTP</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Enter 6-digit OTP (Try 111111)"
            placeholderTextColor={Colors.cardLable}
            keyboardType="number-pad"
            value={otp}
            onChangeText={setOtp}
            maxLength={6}
            secureTextEntry={false}
          />
          
          <TouchableOpacity 
            style={[styles.verifyOtpButton, otp.length !== 6 && styles.disabledButton]} 
            onPress={handleVerifyOtp}
            disabled={otp.length !== 6}
          >
            <Text style={styles.verifyOtpText}>Verify OTP</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.changePhoneButton} 
            onPress={handleChangePhone}
          >
            <Text style={styles.changePhoneText}>Change Phone Number</Text>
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
    paddingBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 8,
    marginBottom: 20,
  },
  otpLabel: {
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
  verifyOtpButton: {
    backgroundColor: Colors.mainColor,
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  disabledButton: {
    backgroundColor: Colors.cardColor, 
  },
  verifyOtpText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: '700',
  },
  changePhoneButton: {
    paddingVertical: 10,
    alignItems: 'center',
  },
  changePhoneText: {
    color: Colors.mainColor,
    fontSize: 14,
    fontWeight: '500',
  },
  agreementText: {
    fontSize: 14,
    color: Colors.cardColor,
    textAlign: 'center',
    fontWeight: '500',
    paddingHorizontal: 10,
  },
});

export default VerifyOtp;
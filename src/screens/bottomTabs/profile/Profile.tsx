import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation, StackActions } from '@react-navigation/native'; 
import globalStyle from '../../../styles/globalStyle';
import ProfileHeaderContent from './components/ProfileHeaderContent';
import Colors from '../../../constants/Colors';
import { ProfileCard, ToggleItem } from './components/ProfileCard'; 
import Icon from 'react-native-vector-icons/Ionicons';
import FocusAwareStatusBar from '../../../shared/FocusAwareStatusBar';
import { logOut } from '../../../redux/authSlice';
import { useAppDispatch } from '../../../redux/hooks';


const Profile = () => {
    const navigation = useNavigation(); 
      const dispatch = useAppDispatch();
    

   const handleLogout = () => {
    console.log('Logging out...');
    
    dispatch(logOut()); 
    navigation.dispatch(
      StackActions.replace('SendOtp' as never)
    );
  };

  return (
    <View style={globalStyle.screenContainer}>
        <FocusAwareStatusBar
        barStyle="dark-content"
        backgroundColor={Colors.white}
      />

      
      <ProfileHeaderContent />

      <ScrollView 
        style={styles.scrollContainer} 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollViewContent}
      >
        
        <ProfileCard title="Contact Info">
            <ToggleItem 
                label="+91 98765 43210" 
                description="Get alerts for new deliveries"
                iconName="call" 
                initialValue={false} 
                isLast={true} 
            />
        </ProfileCard>

        <ProfileCard title="Settings">
            <ToggleItem 
                label="Notifications" 
                description="Get alerts for new deliveries" 
                iconName="notifications" 
                initialValue={true} 
                isLast={false}
            />
             <ToggleItem 
                label="Notifications" 
                description="Get alerts for new deliveries" 
                iconName="moon" 
                initialValue={false} 
                isLast={true}
            />
        </ProfileCard>

         <ProfileCard title="Contact Info">
            <ToggleItem 
                label="+91 98765 43210" 
                description="Get alerts for new deliveries" 
                iconName="call" 
                initialValue={false} 
                isLast={true}
            />
        </ProfileCard>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
            <Icon 
                name="log-out-outline" 
                size={22} 
                color={Colors.white} 
                style={styles.logoutIcon}
            />
            <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
};

export default Profile;

const styles = StyleSheet.create({
    scrollContainer: {
        flex: 1, // 🏆 CRITICAL FIX: Ensures the ScrollView uses all remaining vertical space
    },
    scrollViewContent: {
        paddingHorizontal: 16,
        paddingBottom: 40, 
    },
    logoutButton: {
        backgroundColor: Colors.buttonRed || '#E74C3C',
        borderRadius: 10,
        paddingVertical: 14,
        marginTop: 24,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 5,
        elevation: 6,
    },
    logoutText: {
        fontSize: 18,
        fontWeight: '700',
        color: Colors.white,
        marginLeft: 8,
    },
    logoutIcon: {
        transform: [{ rotate: '180deg' }], 
    }
});
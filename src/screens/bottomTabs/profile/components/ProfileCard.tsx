import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Colors from '../../../../constants/Colors';
import { responsiveFontSize } from 'react-native-responsive-dimensions';

interface ToggleItemProps {
  label: string;
  description: string;
  iconName: string; 
  initialValue: boolean;
  onValueChange?: (value: boolean) => void;
  isLast?: boolean;
}

const ToggleItem: React.FC<ToggleItemProps> = ({
  label,
  description,
  iconName,
  initialValue,
  onValueChange,
  isLast,
}) => {
  const [isEnabled, setIsEnabled] = useState(initialValue);

  const toggleSwitch = () => {
    const newValue = !isEnabled;
    setIsEnabled(newValue);
    if (onValueChange) {
      onValueChange(newValue);
    }
  };

  const IconComponent = () => {
    const iconMap: { [key: string]: string } = {
      notifications: 'notifications-outline',
      moon: 'moon-outline',
      call: 'call-outline',
    };
    
    const color = iconName === 'call' || iconName === 'notifications' 
        ? Colors.mainColor
        : Colors.dividerColor;

    return (
        <Icon 
            name={iconMap[iconName] || 'alert-circle-outline'} 
            size={20} 
            color={color}
            style={styles.toggleIcon} 
        />
    );
  };
    
  if (iconName === 'call') {
      return (
          <View style={[styles.toggleItem, styles.contactItem]}>
              <View style={styles.toggleLeft}>
                  <IconComponent />
                  <View style={styles.contactTextWrapper}> 
                      <Text style={styles.contactTextPrimary}>{label}</Text> 
                  </View>
              </View>
          </View>
      );
  }

  return (
    <View style={[styles.toggleItem, !isLast && styles.toggleSeparator]}>
      <View style={styles.toggleLeft}>
        <IconComponent />
        <View>
          <Text style={styles.toggleLabel}>{label}</Text>
          <Text style={styles.toggleDescription}>{description}</Text>
        </View>
      </View>
      
      <Switch
        trackColor={{ false: Colors.dividerColor, true: Colors.buttonRed }}
        thumbColor={Colors.white}
        onValueChange={toggleSwitch}
        value={isEnabled}
      />
    </View>
  );
};


interface ProfileCardProps {
  title: string;
  children: React.ReactNode;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ title, children }) => (
    <View style={styles.card}>
        <Text style={styles.sixteenText}>{title}</Text>
        <View style={styles.cardContent}>
            {children}
        </View>
    </View>
);

const styles = StyleSheet.create({
    card: {
    backgroundColor: Colors.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.dividerColor,
    padding: 16,
    marginTop: 16,
    shadowColor: '#000000', 
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.1,              
    shadowRadius: 4,              
    elevation: 4,                  
},
    cardContent: {
    },
    toggleItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 10,
    },
      sixteenText: {
    fontSize: responsiveFontSize(2.2),
    color: Colors.cardColor,
    letterSpacing: 0.5,
    fontWeight: '700',
  },
    contactItem: {
        paddingVertical: 5,
        paddingTop: 10,
        paddingBottom: 0, 
    },
    toggleSeparator: {
        borderBottomWidth: 1,
        borderBottomColor: Colors.dividerColor,
    },
    toggleLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    toggleIcon: {
        marginRight: 15,
    },
    toggleLabel: {
        fontSize: 15,
        fontWeight: '500',
        color: Colors.cardColor,
    },
    toggleDescription: {
        fontSize: 13,
        color: Colors.cardLable,
        marginTop: 2,
    },
    contactTextWrapper: {
    },
    contactTextPrimary: { 
        fontSize: 14,
        fontWeight: '500',
        color: Colors.cardColor,
    },
});

export { ProfileCard, ToggleItem };
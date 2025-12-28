import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import CentralHeaderContainer from '../../../../components/centralHeader/CentralHeaderContainer';
import Colors from '../../../../constants/Colors';

const PROFILE_DATA = {
  name: 'Ramesh Patil',
  employeeId: 'EMP-2024-0234',
  role: 'Delivery Agent',
  deliveries: 42,
  pickups: 18,
  services: 12,
  collected: '₹29k',
};


const StatCard: React.FC<{number: number | string, label: string, icon?: any, isCurrency?: boolean}> = ({number, label, icon, isCurrency}) => (
    <View style={styles.statCard}>
        {isCurrency ? (
            <Text style={styles.statNumberCurrency}>{number}</Text>
        ) : (
             <>
                {icon && (
                    <Image 
                        source={icon} 
                        style={styles.statIcon} 
                        resizeMode="contain" 
                        tintColor={Colors.white} 
                    />
                )}
                <Text style={styles.statNumber}>{number}</Text>
             </>
        )}
        <Text style={styles.statLabel}>{label}</Text>
    </View>
);


const ProfileHeaderContent: React.FC = () => {
  return (
    <CentralHeaderContainer>
      <View style={styles.topRow}>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>RP</Text>
        </View>

        <View style={styles.nameDetails}>
          <Text style={styles.nameText}>{PROFILE_DATA.name}</Text>
          <Text style={styles.detailText}>{PROFILE_DATA.employeeId}</Text>
          <Text style={styles.detailText}>{PROFILE_DATA.role}</Text>
        </View>
      </View>
      
      <View style={styles.statsRow}>
        <StatCard number={PROFILE_DATA.deliveries} label="Deliveries" icon={require('../../../../assets/img/box.png')} />
        <StatCard number={PROFILE_DATA.pickups} label="Pickups" icon={require('../../../../assets/img/wave.png')} />
        <StatCard number={PROFILE_DATA.services} label="Services" icon={require('../../../../assets/img/service.png')} />
        <StatCard number={PROFILE_DATA.collected} label="Collected" isCurrency />
      </View>

    </CentralHeaderContainer>
  );
};

const styles = StyleSheet.create({
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  avatarText: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.white,
  },
  nameDetails: {
    flex: 1,
    justifyContent: 'center',
  },
  nameText: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.white,
  },
  detailText: {
    fontSize: 14,
    color: '#FFE1C2', 
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginHorizontal: -4,
  },
  statCard: {
    flex: 1,
    height: 90, 
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
    paddingVertical: 10,
  },
  statIcon: {
    width: 18,
    height: 18,
    marginBottom: 2,
  },
  statNumber: {
    fontSize: 24, 
    fontWeight: '700',
    color: Colors.white,
  },
   statNumberCurrency: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.white,
  },
  statLabel: {
    fontSize: 12,
    color: '#FFE1C2',
    marginTop: 4,
  },
});

export default ProfileHeaderContent;
import React, { useEffect, useRef } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  StyleSheet,
  Animated,
  StyleProp,
  ViewStyle,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import Colors from '../../../constants/Colors';

// ------------ Types ------------
interface Stats {
  total: number;
  delivery: number;
  pickup: number;
  service: number;
}

interface HomeScreenHeaderProps {
  loading?: boolean;
  location?: string;
  stats?: Stats;
}

// ------------ Skeleton / Shimmer ------------
const SkeletonView: React.FC<{ style?: StyleProp<ViewStyle> }> = ({ style }) => {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();

    return () => {
      loop.stop();
    };
  }, [opacity]);

  return (
    <Animated.View
      style={[
        {
          backgroundColor: '#E2E8F0',
          borderRadius: 8,
        },
        style,
        { opacity },
      ]}
    />
  );
};

// ------------ Header Component ------------
const HomeScreenHeader: React.FC<HomeScreenHeaderProps> = ({
  loading = false,
  location = 'Pune, Maharashtra',
  stats = { total: 6, delivery: 3, pickup: 1, service: 2 },
}) => {
  if (loading) {
    // 🔄 SHIMMER / SKELETON UI
    return (
      <SafeAreaView>
        <View style={styles.container}>
          {/* Title + Location skeleton */}
          <SkeletonView style={{ width: 180, height: 26 }} />
          <SkeletonView style={{ width: 140, height: 16, marginTop: 8 }} />

          {/* Stats skeleton */}
          <View style={styles.statsRow}>
            <SkeletonView style={styles.statSkeleton} />
            <SkeletonView style={styles.statSkeleton} />
            <SkeletonView style={styles.statSkeleton} />
            <SkeletonView style={styles.statSkeleton} />
          </View>

          {/* Search skeleton */}
          <SkeletonView style={{ width: '100%', height: 44, borderRadius: 24, marginTop: 20 }} />
        </View>
      </SafeAreaView>
    );
  }

  // ✅ ACTUAL UI
  return (
    <SafeAreaView>
      <View style={styles.container}>
        {/* Title + Location */}
        <View>
          <Text style={styles.title}>Today’s Tasks</Text>
          <Text style={styles.location}>{location}</Text>
        </View>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{stats.total}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{stats.delivery}</Text>
            <Text style={styles.statLabel}>Delivery</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{stats.pickup}</Text>
            <Text style={styles.statLabel}>Pickup</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{stats.service}</Text>
            <Text style={styles.statLabel}>Service</Text>
          </View>
        </View>

        {/* Search bar */}
        <View style={styles.searchContainer}>
          <Icon name="search" size={18} style={styles.searchIcon} />
          <TextInput
            placeholder="Search by name or address..."
            placeholderTextColor="#999"
            style={styles.searchInput}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default HomeScreenHeader;

// ------------ Styles ------------
const ORANGE = '#FF823A';

const styles = StyleSheet.create({
  container: {
    backgroundColor: ORANGE,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    alignItems: 'flex-start',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.white,
  },
  location: {
    marginTop: 4,
    fontSize: 14,
    color: '#FFE1C2',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    width: '100%',
  },
  statCard: {
    flex: 1,
    height: 70,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.white,
  },
  statLabel: {
    fontSize: 12,
    color: '#FFE1C2',
    marginTop: 4,
  },
  searchContainer: {
    marginTop: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 24,
    paddingHorizontal: 14,
    height: 44,
    width: '100%',
  },
  searchIcon: {
    marginRight: 8,
    color: '#999',
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#333',
  },
  statSkeleton: {
    flex: 1,
    height: 70,
    marginHorizontal: 4,
    borderRadius: 14,
  },
});

import React from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import HomeScreenHeader from './HomeScreenHeader';
import globalStyle from '../../../styles/globalStyle';
import FocusAwareStatusBar from '../../../shared/FocusAwareStatusBar';
import Colors from '../../../constants/Colors';
import Card from '../../../components/cards/Card';
import Tabs from '../../../components/tabs/Tabs';

const TABS = [
  { key: 'all', label: 'All' },
  { key: 'deliveries', label: 'Deliveries' },
  { key: 'pickups', label: 'Pickups' },
  { key: 'service', label: 'Service' },
];

const MOCK_TASKS = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    address: 'Flat 301, Sunshine Apartments, Koregaon Park, Pune',
    status: 'Pending',
    type: 'Delivery',
    items: 3,
    time: '10:00 AM-12:00 PM',
  },
  {
    id: '2',
    name: 'Rajesh Kumar',
    address: 'Flat 301, Sunshine Apartments, Koregaon Park, Pune',
    status: 'In Progress',
    type: 'Pickup',
    items: 3,
    time: '10:00 AM-12:00 PM',
  },
  {
    id: '3',
    name: 'Rajesh Kumar',
    address: 'Flat 301, Sunshine Apartments, Koregaon Park, Pune',
    status: 'Pending',
    type: 'Delivery',
    items: 3,
    time: '10:00 AM-12:00 PM',
  },
];

const Home = () => {
  const [loading] = React.useState(false);
  const [activeTab, setActiveTab] = React.useState('all');

  const stats = {
    total: 6,
    delivery: 3,
    pickup: 1,
    service: 2,
  };

  const filteredTasks = React.useMemo(() => {
    if (activeTab === 'all') return MOCK_TASKS;
    if (activeTab === 'deliveries') {
      return MOCK_TASKS.filter(t => t.type === 'Delivery');
    }
    if (activeTab === 'pickups') {
      return MOCK_TASKS.filter(t => t.type === 'Pickup');
    }
    if (activeTab === 'service') {
      // demo filter
      return MOCK_TASKS;
    }
    return MOCK_TASKS;
  }, [activeTab]);

  return (
    <View style={globalStyle.screenContainer}>
      <FocusAwareStatusBar
        barStyle="dark-content"
        backgroundColor={Colors.white}
      />

      {/* Pure screen ka inner wrapper */}
      <View style={globalStyle.screenContainerInnerHome}>
        {/* 🔶 Orange header (fixed) */}
        <HomeScreenHeader
          loading={loading}
          location="Pune, Maharashtra"
          stats={stats}
        />

        <View style={globalStyle.padding_2_percentage} />

        {/* 🔘 Tabs (fixed) */}
        <Tabs
          tabs={TABS}
          activeKey={activeTab}
          onChange={setActiveTab}
        />

        <View style={globalStyle.padding_2_percentage} />

        {/* 📝 Sirf yeh list scroll hogi */}
        <FlatList
          data={filteredTasks}
          keyExtractor={item => item.id}
          renderItem={({ item }) => <Card task={item} />}
          contentContainerStyle={styles.listWrapper}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  listWrapper: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
});

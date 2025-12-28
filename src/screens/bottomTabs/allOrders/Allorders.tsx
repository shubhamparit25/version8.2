import React from 'react';
import {
    View,
    StyleSheet,
    FlatList,
    TextInput,
    Text,
} from 'react-native';
import globalStyle from '../../../styles/globalStyle';
import FocusAwareStatusBar from '../../../shared/FocusAwareStatusBar';
import Colors from '../../../constants/Colors';
import Tabs from '../../../components/tabs/Tabs';
import Card from '../../../components/cards/Card';
import Icon from 'react-native-vector-icons/Ionicons';

const ORANGE = '#FF8A2D';

const TABS = [
    { key: 'active', label: 'Active ( 3 )' },
    { key: 'complete', label: 'Complete ( 2 )' },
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
        items: 2,
        time: '11:00 AM-01:00 PM',
    },
    {
        id: '3',
        name: 'Rajesh Kumar',
        address: 'Flat 301, Sunshine Apartments, Koregaon Park, Pune',
        status: 'Pending',
        type: 'Delivery',
        items: 1,
        time: '02:00 PM-04:00 PM',
    },
    {
        id: '4',
        name: 'Rajesh Kumar',
        address: 'Flat 301, Sunshine Apartments, Koregaon Park, Pune',
        status: 'Completed',
        type: 'Delivery',
        items: 4,
        time: 'Yesterday',
    },
    {
        id: '5',
        name: 'Rajesh Kumar',
        address: 'Flat 301, Sunshine Apartments, Koregaon Park, Pune',
        status: 'Completed',
        type: 'Pickup',
        items: 5,
        time: '2 days ago',
    },
];

const AllOrders = () => {
    const [activeTab, setActiveTab] = React.useState<'active' | 'complete'>(
        'active',
    );
    const [search, setSearch] = React.useState('');

    const filteredTasks = React.useMemo(() => {
        let data = MOCK_TASKS;

        if (activeTab === 'active') {
            data = data.filter(t => t.status !== 'Completed');
        } else if (activeTab === 'complete') {
            data = data.filter(t => t.status === 'Completed');
        }

        if (search.trim()) {
            const q = search.toLowerCase();
            data = data.filter(
                t =>
                    t.name.toLowerCase().includes(q) ||
                    t.address.toLowerCase().includes(q) ||
                    t.id.toLowerCase().includes(q),
            );
        }

        return data;
    }, [activeTab, search]);

    return (
        <View style={globalStyle.screenContainer}>
            <FocusAwareStatusBar
                barStyle="dark-content"
                backgroundColor={Colors.white}
            />

            {/* Outer wrapper */}
            <View style={styles.container}>
                {/* 🔶 Orange header: title + search */}
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>All Orders</Text>

                    <View style={styles.searchContainer}>
                        <Icon
                            name="search-outline"
                            size={18}
                            color="#9CA3AF"
                            style={styles.searchIcon}
                        />
                        <TextInput
                            value={search}
                            onChangeText={setSearch}
                            placeholder="Search by ID, name or address..."
                            placeholderTextColor="#9CA3AF"
                            style={styles.searchInput}
                        />
                    </View>
                </View>

                {/* White/grey content area */}
                <View style={styles.contentArea}>

                    <Tabs
                        tabs={TABS}
                        activeKey={activeTab}
                        onChange={key => setActiveTab(key as 'active' | 'complete')}
                    />
                    <View style={globalStyle.padding_3_percentage} />

                    {/* List – only this scrolls */}
                    <FlatList
                        data={filteredTasks}
                        keyExtractor={item => item.id}
                        renderItem={({ item }) => <Card task={item} hideTime />}
                        contentContainerStyle={styles.listWrapper}
                        showsVerticalScrollIndicator={false}
                    />
                </View>
            </View>
        </View>
    );
};

export default AllOrders;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.commonBgColor,
    },

    // Header (orange part)
    header: {
        backgroundColor: ORANGE,
        paddingHorizontal: 16,
        paddingTop: 16,
        paddingBottom: 20,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 16,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        paddingHorizontal: 14,
        height: 44,
    },
    searchIcon: {
        marginRight: 8,
    },
    searchInput: {
        flex: 1,
        fontSize: 14,
        color: '#111827',
    },

    // Content (tabs + list)
    contentArea: {
        flex: 1,
        backgroundColor: Colors.commonBgColor,
        paddingTop: 16,
    },
    listWrapper: {
        paddingHorizontal: 16,
        paddingBottom: 40,
    },
});

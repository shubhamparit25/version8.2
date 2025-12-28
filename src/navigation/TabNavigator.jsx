import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Screens from './MainRouterLazy';
import Icon from 'react-native-vector-icons/Ionicons';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarIcon: ({ focused, color, size }) => {
          let iconName = '';

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'All Orders') {
            iconName = focused ? 'cube' : 'cube-outline';
          } else if (route.name === 'Maps') {
            iconName = focused ? 'location' : 'location-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Icon name={iconName} size={24} color={color} />;
        },

        tabBarActiveTintColor: '#FF823A',
        tabBarInactiveTintColor: 'gray',
      })}
    >

      <Tab.Screen name="Home" component={Screens.Home} />

      <Tab.Screen name="All Orders" component={Screens.AllOrders} />
   
      <Tab.Screen name="Maps" component={Screens.Settings} />
    
      <Tab.Screen name="Profile" component={Screens.Profile} />
      
    </Tab.Navigator>
  );
};

export default TabNavigator;
import React from 'react';
import AllOrders from '../screens/bottomTabs/allOrders/Allorders';

// Lazy load the screens explicitly
const Screens = {
  Onboarding: React.lazy(() => import('../screens/auth/OnboardingScreen')),
  Home: React.lazy(() => import('../screens/bottomTabs/home/Home')),
  AllOrders: React.lazy(() => import('../screens/bottomTabs/allOrders/Allorders')),
  Profile: React.lazy(() => import('../screens/bottomTabs/profile/Profile')),
  Settings: React.lazy(() => import('../screens/bottomTabs/Settings')),
  BottomTabs: React.lazy(() => import('./TabNavigator')),
  // Auth Screens
  SendOtp: React.lazy(() => import('../screens/auth/SendOtp')),
  VerifyOtp: React.lazy(() => import('../screens/auth/VerifyOtp')),
  ProfileSetup: React.lazy(() => import('../screens/auth/ProfileSetup')),
};

export default Screens;

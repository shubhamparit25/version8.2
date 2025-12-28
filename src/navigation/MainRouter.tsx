import React, { useEffect, useState, Suspense } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { logOut } from '../redux/authSlice';
import Screens from './MainRouterLazy';
import LoadingScreen from './LoadingScreen';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const Stack = createNativeStackNavigator();

const MainRouter = () => {
  const userDetails = useAppSelector(state => state?.login?.loginData);
  const dispatch = useAppDispatch();
  const [isLogged, setIsLogged] = useState(false);

  useEffect(() => {
    const tokenValid =
      userDetails?.exp && userDetails?.exp > Math.floor(Date.now() / 1000);
    setIsLogged(tokenValid);
    if (!tokenValid && userDetails?.isLogged) {
      dispatch(logOut(null));
    }
  }, [userDetails]);

  const screenList = {
    loggedIn: [
      { name: 'BottomTabs', component: Screens.BottomTabs },
    ],
    loggedOut: [
      { name: 'SendOtp', component: Screens.SendOtp },
      { name: 'Onboarding', component: Screens.Onboarding },
      { name: 'VerifyOtp', component: Screens.VerifyOtp },
      { name: 'ProfileSetup', component: Screens.ProfileSetup },
    ],
  };

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
          }}
          screenLayout={({ children }) => (
            <Suspense fallback={<LoadingScreen />}>{children}</Suspense>
          )}>
          {screenList[
            isLogged ? 'loggedIn' : 'loggedOut'
          ].map(({ name, component }) => (
            <Stack.Screen
              key={name}
              name={name}
              component={component}
            />
          ))}
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
};

export default MainRouter;

import * as React from 'react';
import { useIsFocused } from '@react-navigation/native';
import { StatusBar, StatusBarProps } from 'react-native';

const FocusAwareStatusBar = (props) => {
  const isFocused = useIsFocused();
  return isFocused ? (
    <StatusBar
      translucent={true}
      showHideTransition={'slide'}
      backgroundColor={'transparent'}
      barStyle={'default'}
      {...props}
    />
  ) : null;
};

export default React.memo(FocusAwareStatusBar);

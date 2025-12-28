// CentralHeaderContainer.tsx
import React, { ReactNode } from 'react';
import { SafeAreaView, View, StyleSheet, StyleProp, ViewStyle } from 'react-native';

interface CentralHeaderContainerProps {
  children: ReactNode;
  // This allows overriding styles if needed
  containerStyle?: StyleProp<ViewStyle>; 
}

const CentralHeaderContainer: React.FC<CentralHeaderContainerProps> = ({
  children,
  containerStyle,
}) => {
  return (
    <SafeAreaView>
      <View style={[styles.container, containerStyle]}>
        {children}
      </View>
    </SafeAreaView>
  );
};

export default CentralHeaderContainer;

const ORANGE = '#FF823A';

const styles = StyleSheet.create({
  container: {
    backgroundColor: ORANGE,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    // Note: We remove alignItems: 'flex-start' so the content can manage its own alignment
    // alignItems: 'flex-start',
  },
});
// src/screens/Home/HomeTabs.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const Tabs = ({ tabs, activeKey, onChange }) => {
  const count = tabs.length;
  const useHalfWidth = count === 2; // 2 tabs => 50/50

  return (
    <View style={styles.tabsWrapper}>
      {tabs.map(tab => {
        const isActive = tab.key === activeKey;
        return (
          <TouchableOpacity
            key={tab.key}
            style={[
              styles.tabItemBase,
              useHalfWidth ? styles.tab50 : styles.tabFlex,
              isActive && styles.tabItemActive,
            ]}
            onPress={() => onChange(tab.key)}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.tabText,
                isActive && styles.tabTextActive,
              ]}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default Tabs;

const styles = StyleSheet.create({
  // Outer pill background
  tabsWrapper: {
    // marginTop: 16,
    marginHorizontal: 16,
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderRadius: 5,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },

  tabItemBase: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: 5,
    backgroundColor: 'transparent',
  },

  tab50: {
    width: '50%',
  },

  // 3–4 tabs: flex equally
  tabFlex: {
    flex: 1,
  },

  // Active tab style (white pill)
  tabItemActive: {
    backgroundColor: '#FFFFFF',
  },

  // Text styles
  tabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280', // unselected
  },
  tabTextActive: {
    color: '#2B3C4F', // selected
  },
});

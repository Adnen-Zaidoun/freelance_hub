import React from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../constants/theme';

export default function SafeScreen({ 
  children, 
  style, 
  statusBarStyle = 'dark-content',
  backgroundColor = COLORS.background,
  ...props 
}) {
  return (
    <>
      <StatusBar 
        barStyle={statusBarStyle} 
        backgroundColor={backgroundColor}
        translucent={false}
      />
      <SafeAreaView style={[styles.container, { backgroundColor }, style]} {...props}>
        {children}
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
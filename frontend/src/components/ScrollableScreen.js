import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';

export default function ScrollableScreen({ children, style, contentStyle }) {
  return (
    <ScrollView 
      style={[styles.container, style]}
      contentContainerStyle={[styles.content, contentStyle]}
      showsVerticalScrollIndicator={true}
      bounces={true}
      nestedScrollEnabled={true}
    >
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingBottom: 100,
  }
});

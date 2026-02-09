import React from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';

export default function Card({ 
  children, 
  style, 
  shadow = 'md',
  padding = 'md',
  ...props 
}) {
  const getCardStyle = () => {
    const baseStyle = [styles.card];
    
    if (shadow && SHADOWS[shadow]) {
      baseStyle.push(SHADOWS[shadow]);
    }
    
    if (padding && styles[`padding${padding.charAt(0).toUpperCase() + padding.slice(1)}`]) {
      baseStyle.push(styles[`padding${padding.charAt(0).toUpperCase() + padding.slice(1)}`]);
    }
    
    return baseStyle;
  };

  return (
    <View style={[getCardStyle(), style]} {...props}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: BORDER_RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.gray100,
  },
  
  // Padding variants
  paddingSm: {
    padding: SPACING.sm,
  },
  paddingMd: {
    padding: SPACING.md,
  },
  paddingLg: {
    padding: SPACING.lg,
  },
  paddingXl: {
    padding: SPACING.xl,
  },
});
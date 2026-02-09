import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Button from './Button';
import { COLORS, TYPOGRAPHY, SPACING } from '../constants/theme';

export default function EmptyState({ 
  icon = '📭',
  title = 'Nothing here yet',
  message = 'Check back later for updates',
  actionText,
  onAction,
  style,
  ...props 
}) {
  return (
    <View style={[styles.container, style]} {...props}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      
      {actionText && onAction && (
        <Button
          variant="primary"
          onPress={onAction}
          style={styles.actionButton}
        >
          {actionText}
        </Button>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  
  icon: {
    fontSize: 64,
    marginBottom: SPACING.lg,
  },
  
  title: {
    fontSize: TYPOGRAPHY.xl,
    fontWeight: TYPOGRAPHY.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  
  message: {
    fontSize: TYPOGRAPHY.base,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: TYPOGRAPHY.lineHeight.relaxed * TYPOGRAPHY.base,
    marginBottom: SPACING.xl,
  },
  
  actionButton: {
    minWidth: 200,
  },
});
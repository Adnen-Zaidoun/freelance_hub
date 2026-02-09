import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { COLORS, TYPOGRAPHY, SPACING } from '../constants/theme';

export default function RoleSwitcher({ currentRole, onRoleChange, style }) {
  const switchRole = (newRole) => {
    if (newRole === currentRole) return;
    
    Alert.alert(
      'Switch Role',
      `Switch to ${newRole === 'freelancer' ? 'Freelancer' : 'Client'} mode?\n\nYou'll see different features and options based on your role.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Switch',
          onPress: () => onRoleChange(newRole)
        }
      ]
    );
  };

  return (
    <View style={[styles.container, style]}>
      <Text style={styles.title}>I want to:</Text>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[
            styles.roleButton,
            styles.freelancerButton,
            currentRole === 'freelancer' && styles.activeButton
          ]}
          onPress={() => switchRole('freelancer')}
        >
          <Text style={styles.roleIcon}>💼</Text>
          <View style={styles.roleContent}>
            <Text style={[
              styles.roleTitle,
              currentRole === 'freelancer' && styles.activeText
            ]}>
              Find Work
            </Text>
            <Text style={[
              styles.roleSubtitle,
              currentRole === 'freelancer' && styles.activeSubtext
            ]}>
              Browse jobs & apply
            </Text>
          </View>
          {currentRole === 'freelancer' && (
            <Text style={styles.checkmark}>✓</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.roleButton,
            styles.clientButton,
            currentRole === 'client' && styles.activeButton
          ]}
          onPress={() => switchRole('client')}
        >
          <Text style={styles.roleIcon}>🏢</Text>
          <View style={styles.roleContent}>
            <Text style={[
              styles.roleTitle,
              currentRole === 'client' && styles.activeText
            ]}>
              Hire Talent
            </Text>
            <Text style={[
              styles.roleSubtitle,
              currentRole === 'client' && styles.activeSubtext
            ]}>
              Post jobs & hire
            </Text>
          </View>
          {currentRole === 'client' && (
            <Text style={styles.checkmark}>✓</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.surface,
    borderRadius: 12,
    padding: SPACING.md,
    marginVertical: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.gray200,
  },
  title: {
    fontSize: TYPOGRAPHY.sm,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  buttonContainer: {
    gap: SPACING.sm,
  },
  roleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SPACING.md,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.gray200,
    backgroundColor: COLORS.gray50,
  },
  freelancerButton: {
    borderColor: '#667eea',
  },
  clientButton: {
    borderColor: '#1976d2',
  },
  activeButton: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  roleIcon: {
    fontSize: 24,
    marginRight: SPACING.md,
  },
  roleContent: {
    flex: 1,
  },
  roleTitle: {
    fontSize: TYPOGRAPHY.base,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  roleSubtitle: {
    fontSize: TYPOGRAPHY.sm,
    color: COLORS.textSecondary,
  },
  activeText: {
    color: COLORS.surface,
  },
  activeSubtext: {
    color: 'rgba(255, 255, 255, 0.8)',
  },
  checkmark: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.surface,
  },
});
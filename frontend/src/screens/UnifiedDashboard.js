import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useApp } from '../context/AppContext';
import FreelancerDashboard from './FreelancerDashboard';
import ClientDashboard from './ClientDashboard';
import FadeInView from '../components/FadeInView';
import { COLORS, TYPOGRAPHY, SPACING } from '../constants/theme';

export default function UnifiedDashboard({ navigation, route }) {
  const { user, setUser } = useApp();
  const [currentRole, setCurrentRole] = useState(user?.role || user?.userType || 'freelancer');

  // Update currentRole when user data changes
  useEffect(() => {
    console.log('UnifiedDashboard - User data:', user);
    console.log('UnifiedDashboard - User role:', user?.role);
    console.log('UnifiedDashboard - User userType:', user?.userType);
    
    if (user?.role) {
      console.log('Setting currentRole to:', user.role);
      setCurrentRole(user.role);
    } else if (user?.userType) {
      console.log('Setting currentRole to userType:', user.userType);
      setCurrentRole(user.userType);
    }
  }, [user]);

  const switchRole = (newRole) => {
    Alert.alert(
      'Switch Role',
      `Switch to ${newRole === 'freelancer' ? 'Freelancer' : 'Client'} mode?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Switch',
          onPress: () => {
            setCurrentRole(newRole);
            // Update user context
            setUser(prev => ({ ...prev, role: newRole, userType: newRole }));
          }
        }
      ]
    );
  };

  const RoleSwitcher = () => (
    <View style={styles.roleSwitcher}>
      <Text style={styles.switcherTitle}>Switch Mode:</Text>
      <Text style={styles.debugText}>Debug - Current Role: {currentRole}</Text>
      <Text style={styles.debugText}>Debug - User Role: {user?.role}</Text>
      <Text style={styles.debugText}>Debug - User UserType: {user?.userType}</Text>
      <View style={styles.switcherButtons}>
        <TouchableOpacity
          style={[
            styles.roleButton,
            currentRole === 'freelancer' && styles.activeRoleButton
          ]}
          onPress={() => switchRole('freelancer')}
        >
          <Text style={styles.roleIcon}>💼</Text>
          <Text style={[
            styles.roleText,
            currentRole === 'freelancer' && styles.activeRoleText
          ]}>
            Freelancer
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.roleButton,
            currentRole === 'client' && styles.activeRoleButton
          ]}
          onPress={() => switchRole('client')}
        >
          <Text style={styles.roleIcon}>🏢</Text>
          <Text style={[
            styles.roleText,
            currentRole === 'client' && styles.activeRoleText
          ]}>
            Client
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // Create modified route params with current role
  const modifiedRoute = {
    ...route,
    params: {
      ...route?.params,
      userData: { ...user, role: currentRole, userType: currentRole }
    }
  };

  return (
    <View style={styles.container}>
      <FadeInView style={styles.header}>
        <RoleSwitcher />
      </FadeInView>
      
      <View style={styles.dashboardContainer}>
        {currentRole === 'freelancer' ? (
          <FreelancerDashboard navigation={navigation} route={modifiedRoute} />
        ) : (
          <ClientDashboard navigation={navigation} route={modifiedRoute} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray200,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  roleSwitcher: {
    alignItems: 'center',
  },
  switcherTitle: {
    fontSize: TYPOGRAPHY.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
    fontWeight: '600',
  },
  switcherButtons: {
    flexDirection: 'row',
    backgroundColor: COLORS.gray100,
    borderRadius: 25,
    padding: 4,
  },
  roleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
    minWidth: 120,
    justifyContent: 'center',
  },
  activeRoleButton: {
    backgroundColor: COLORS.primary,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  roleIcon: {
    fontSize: 16,
    marginRight: SPACING.xs,
  },
  roleText: {
    fontSize: TYPOGRAPHY.sm,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  activeRoleText: {
    color: COLORS.surface,
  },
  debugText: {
    fontSize: 12,
    color: 'red',
    textAlign: 'center',
    marginBottom: 5,
  },
  dashboardContainer: {
    flex: 1,
  },
});
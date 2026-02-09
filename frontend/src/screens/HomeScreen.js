import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useApp } from '../context/AppContext';

export default function HomeScreen({ navigation, route }) {
  const { user } = useApp();
  const userData = route?.params?.userData || user;
  
  // Get time-based greeting
  const getTimeBasedGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  // Get user type specific message
  const getUserTypeMessage = () => {
    const userType = userData?.userType || userData?.type || 'freelancer';
    if (userType === 'freelancer') {
      return 'Ready to take on new challenges today?';
    } else {
      return 'Ready to find the perfect freelancer for your project?';
    }
  };
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🚀 Freelance Hub</Text>
        <Text style={styles.subtitle}>Your gateway to success</Text>
      </View>
      
      {/* Welcome Section */}
      <View style={styles.welcomeSection}>
        <Text style={styles.welcomeTitle}>
          {getTimeBasedGreeting()}, {userData?.name || 'User'}! 👋
        </Text>
        <Text style={styles.welcomeText}>{getUserTypeMessage()}</Text>
      </View>

      {/* Quick Stats */}
      <View style={styles.quickStats}>
        <Text style={styles.statsTitle}>📊 Your Overview</Text>
        <View style={styles.statsRow}>
          {(userData?.userType || userData?.type) === 'freelancer' ? (
            <>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>12</Text>
                <Text style={styles.statLabel}>Available Jobs</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>5</Text>
                <Text style={styles.statLabel}>Applications</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>{userData?.rating || '4.8'}</Text>
                <Text style={styles.statLabel}>Rating</Text>
              </View>
            </>
          ) : (
            <>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>3</Text>
                <Text style={styles.statLabel}>Posted Jobs</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>18</Text>
                <Text style={styles.statLabel}>Applications</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>4.9</Text>
                <Text style={styles.statLabel}>Client Rating</Text>
              </View>
            </>
          )}
        </View>
      </View>

      {/* Recent Activity */}
      <View style={styles.activitySection}>
        <Text style={styles.sectionTitle}>🕒 Recent Activity</Text>
        
        {(userData?.userType || userData?.type) === 'freelancer' ? (
          <>
            <View style={styles.activityItem}>
              <Text style={styles.activityIcon}>💼</Text>
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>New job match found: "React Native App"</Text>
                <Text style={styles.activityTime}>2 hours ago</Text>
              </View>
            </View>

            <View style={styles.activityItem}>
              <Text style={styles.activityIcon}>💬</Text>
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>Message from TechStart Inc.</Text>
                <Text style={styles.activityTime}>5 hours ago</Text>
              </View>
            </View>

            <View style={[styles.activityItem, { borderBottomWidth: 0 }]}>
              <Text style={styles.activityIcon}>💰</Text>
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>Payment received: $500</Text>
                <Text style={styles.activityTime}>1 day ago</Text>
              </View>
            </View>
          </>
        ) : (
          <>
            <View style={styles.activityItem}>
              <Text style={styles.activityIcon}>📋</Text>
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>New application for "Website Redesign"</Text>
                <Text style={styles.activityTime}>1 hour ago</Text>
              </View>
            </View>

            <View style={styles.activityItem}>
              <Text style={styles.activityIcon}>💬</Text>
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>Message from Sarah Johnson</Text>
                <Text style={styles.activityTime}>3 hours ago</Text>
              </View>
            </View>

            <View style={[styles.activityItem, { borderBottomWidth: 0 }]}>
              <Text style={styles.activityIcon}>✅</Text>
              <View style={styles.activityContent}>
                <Text style={styles.activityTitle}>Project "Logo Design" completed</Text>
                <Text style={styles.activityTime}>2 days ago</Text>
              </View>
            </View>
          </>
        )}
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <Text style={styles.sectionTitle}>⚡ Quick Actions</Text>
        
        {(userData?.userType || userData?.type) === 'freelancer' ? (
          <>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => navigation.navigate('JobsList')}
            >
              <Text style={styles.actionIcon}>🔍</Text>
              <Text style={styles.actionText}>Browse New Jobs</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => navigation.navigate('MyApplications')}
            >
              <Text style={styles.actionIcon}>📋</Text>
              <Text style={styles.actionText}>My Applications</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.actionButton, { marginBottom: 0 }]}
              onPress={() => navigation.navigate('Messages')}
            >
              <Text style={styles.actionIcon}>💬</Text>
              <Text style={styles.actionText}>Check Messages</Text>
            </TouchableOpacity>
          </>
        ) : (
          <>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => navigation.navigate('PostJob')}
            >
              <Text style={styles.actionIcon}>➕</Text>
              <Text style={styles.actionText}>Post New Job</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => navigation.navigate('ManageJobs')}
            >
              <Text style={styles.actionIcon}>📋</Text>
              <Text style={styles.actionText}>Manage My Jobs</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.actionButton, { marginBottom: 0 }]}
              onPress={() => navigation.navigate('Messages')}
            >
              <Text style={styles.actionIcon}>💬</Text>
              <Text style={styles.actionText}>Check Messages</Text>
            </TouchableOpacity>
          </>
        )}
      </View>

      {/* Tips Section */}
      <View style={styles.tipsSection}>
        <Text style={styles.sectionTitle}>💡 Today's Tip</Text>
        <View style={styles.tipCard}>
          <Text style={styles.tipText}>
            {(userData?.userType || userData?.type) === 'freelancer' 
              ? `"Hi ${userData?.name || 'User'}! Complete your profile with a professional photo and detailed skills to increase your chances of getting hired by 60%!"`
              : `"Hi ${userData?.name || 'User'}! Write clear, detailed job descriptions and set realistic budgets to attract 3x more quality applications!"`
            }
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#667eea',
    padding: 30,
    paddingTop: 60,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
  },
  welcomeSection: {
    margin: 15,
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  welcomeTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  welcomeText: {
    fontSize: 16,
    color: '#7f8c8d',
  },
  quickStats: {
    margin: 15,
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statCard: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#667eea',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#7f8c8d',
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
  },
  activitySection: {
    margin: 15,
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f2f6',
  },
  activityIcon: {
    fontSize: 20,
    marginRight: 15,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 2,
  },
  activityTime: {
    fontSize: 12,
    color: '#7f8c8d',
  },
  quickActions: {
    margin: 15,
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  actionIcon: {
    fontSize: 18,
    marginRight: 15,
  },
  actionText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
  },
  tipsSection: {
    margin: 15,
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    marginBottom: 30,
  },
  tipCard: {
    backgroundColor: '#e8f4fd',
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#667eea',
  },
  tipText: {
    fontSize: 14,
    color: '#2c3e50',
    lineHeight: 20,
    fontStyle: 'italic',
  },
});
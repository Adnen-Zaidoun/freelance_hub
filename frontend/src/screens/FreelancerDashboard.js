import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import FadeInView from '../components/FadeInView';
import AnimatedButton from '../components/AnimatedButton';

const mockJobs = [
  {
    id: 1,
    title: "React Native Mobile App",
    company: "Tech Startup Inc.",
    budget: "$2,500",
    duration: "2-3 weeks",
    skills: ["React Native", "JavaScript", "API Integration"],
    description: "Looking for an experienced React Native developer to build a cross-platform mobile application.",
    postedTime: "2 hours ago"
  },
  {
    id: 2,
    title: "UI/UX Design for E-commerce",
    company: "Online Store Co.",
    budget: "$1,800",
    duration: "1-2 weeks",
    skills: ["UI/UX Design", "Figma", "Prototyping"],
    description: "Need a creative designer to redesign our e-commerce platform with modern UI/UX principles.",
    postedTime: "5 hours ago"
  },
  {
    id: 3,
    title: "Full Stack Web Development",
    company: "Digital Agency",
    budget: "$3,200",
    duration: "3-4 weeks",
    skills: ["React", "Node.js", "MongoDB"],
    description: "Seeking a full-stack developer to build a comprehensive web application from scratch.",
    postedTime: "1 day ago"
  }
];

export default function FreelancerDashboard({ navigation, route }) {
  const userData = route?.params?.userData || { name: 'Freelancer', email: 'freelancer@example.com' };

  const navigateToJobDetails = (job) => {
    navigation.navigate('JobDetails', { job });
  };

  const stats = [
    { label: 'Active Projects', value: '3', icon: '📊' },
    { label: 'Completed', value: '47', icon: '✅' },
    { label: 'Total Earnings', value: '$45,230', icon: '💰' },
    { label: 'Rating', value: '4.8⭐', icon: '⭐' }
  ];

  return (
    <View style={styles.container}>
      <FadeInView>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          {/* Welcome Section */}
          <View style={styles.welcomeSection}>
            <Text style={styles.welcomeText}>Welcome back, {userData.name}! 👋</Text>
            <Text style={styles.subtitle}>Ready to find your next project?</Text>
          </View>

          {/* Stats Cards */}
          <View style={styles.statsContainer}>
            {stats.map((stat, index) => (
              <View key={index} style={styles.statCard}>
                <Text style={styles.statIcon}>{stat.icon}</Text>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>

          {/* Quick Actions */}
          <View style={styles.quickActions}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionButtons}>
              <AnimatedButton 
                style={[styles.actionButton, { backgroundColor: '#007bff' }]}
                onPress={() => navigation.navigate('JobsList')}
              >
                <Text style={styles.actionButtonText}>🔍 Browse Jobs</Text>
              </AnimatedButton>
              
              <AnimatedButton 
                style={[styles.actionButton, { backgroundColor: '#28a745' }]}
                onPress={() => navigation.navigate('MyApplications')}
              >
                <Text style={styles.actionButtonText}>📄 My Applications</Text>
              </AnimatedButton>
            </View>
          </View>

          {/* Recent Job Opportunities */}
          <View style={styles.jobsSection}>
            <Text style={styles.sectionTitle}>🔥 Hot Job Opportunities</Text>
            
            {mockJobs.map((job) => (
              <TouchableOpacity 
                key={job.id} 
                style={styles.jobCard}
                onPress={() => navigateToJobDetails(job)}
              >
                <View style={styles.jobHeader}>
                  <Text style={styles.jobTitle}>{job.title}</Text>
                  <Text style={styles.jobBudget}>{job.budget}</Text>
                </View>
                
                <Text style={styles.jobCompany}>{job.company}</Text>
                <Text style={styles.jobDuration}>⏱️ {job.duration}</Text>
                
                <View style={styles.skillsContainer}>
                  {job.skills.slice(0, 3).map((skill, index) => (
                    <View key={index} style={styles.skillTag}>
                      <Text style={styles.skillText}>{skill}</Text>
                    </View>
                  ))}
                </View>
                
                <Text style={styles.jobDescription} numberOfLines={2}>
                  {job.description}
                </Text>
                
                <View style={styles.jobFooter}>
                  <Text style={styles.postedTime}>{job.postedTime}</Text>
                  <AnimatedButton style={styles.applyButton}>
                    <Text style={styles.applyButtonText}>Apply Now</Text>
                  </AnimatedButton>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Bottom Actions */}
          <View style={styles.bottomActions}>
            <AnimatedButton 
              style={styles.primaryButton}
              onPress={() => navigation.navigate('Profile')}
            >
              <Text style={styles.primaryButtonText}>👤 View Profile</Text>
            </AnimatedButton>
            
            <AnimatedButton 
              style={styles.secondaryButton}
              onPress={() => navigation.navigate('Messages')}
            >
              <Text style={styles.secondaryButtonText}>💬 Messages</Text>
            </AnimatedButton>
          </View>
        </ScrollView>
      </FadeInView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa'
  },
  scrollContainer: {
    padding: 20
  },
  welcomeSection: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5
  },
  subtitle: {
    fontSize: 16,
    color: '#6c757d'
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20
  },
  statCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    width: '48%',
    marginBottom: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  statIcon: {
    fontSize: 24,
    marginBottom: 8
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 4
  },
  statLabel: {
    fontSize: 12,
    color: '#6c757d',
    textAlign: 'center'
  },
  quickActions: {
    marginBottom: 20
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  actionButton: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 12,
    marginHorizontal: 5,
    alignItems: 'center'
  },
  actionButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },
  jobsSection: {
    marginBottom: 20
  },
  jobCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8
  },
  jobTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    flex: 1,
    marginRight: 10
  },
  jobBudget: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#28a745'
  },
  jobCompany: {
    fontSize: 14,
    color: '#007bff',
    marginBottom: 5
  },
  jobDuration: {
    fontSize: 14,
    color: '#6c757d',
    marginBottom: 10
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 10
  },
  skillTag: {
    backgroundColor: '#e9ecef',
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginRight: 8,
    marginBottom: 5
  },
  skillText: {
    fontSize: 12,
    color: '#495057',
    fontWeight: '500'
  },
  jobDescription: {
    fontSize: 14,
    color: '#6c757d',
    lineHeight: 20,
    marginBottom: 15
  },
  jobFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  postedTime: {
    fontSize: 12,
    color: '#adb5bd'
  },
  applyButton: {
    backgroundColor: '#007bff',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20
  },
  applyButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold'
  },
  bottomActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10
  },
  primaryButton: {
    backgroundColor: '#007bff',
    flex: 1,
    paddingVertical: 15,
    borderRadius: 12,
    marginRight: 10,
    alignItems: 'center'
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },
  secondaryButton: {
    backgroundColor: '#6c757d',
    flex: 1,
    paddingVertical: 15,
    borderRadius: 12,
    marginLeft: 10,
    alignItems: 'center'
  },
  secondaryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  }
});
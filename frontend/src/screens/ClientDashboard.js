import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Animated } from 'react-native';

const newsData = [
  {
    id: 1,
    title: "AI Revolution in Software Development",
    summary: "How artificial intelligence is transforming the way we build applications",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=300&h=200&fit=crop",
    time: "2 hours ago",
    category: "AI"
  },
  {
    id: 2,
    title: "React Native 0.73 Released",
    summary: "New features and performance improvements for mobile development",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=300&h=200&fit=crop",
    time: "5 hours ago",
    category: "Software"
  },
  {
    id: 3,
    title: "Machine Learning in Mobile Apps",
    summary: "Integrating ML models for better user experiences",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=300&h=200&fit=crop",
    time: "1 day ago",
    category: "AI"
  }
];

const completedProjects = [
  {
    id: 1,
    title: "E-commerce Mobile App",
    client: "TechStore Inc.",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=300&h=200&fit=crop",
    budget: "$2,500",
    rating: "⭐⭐⭐⭐⭐",
    tech: "React Native, Node.js"
  },
  {
    id: 2,
    title: "AI Chatbot Integration",
    client: "StartupCo",
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=300&h=200&fit=crop",
    budget: "$1,800",
    rating: "⭐⭐⭐⭐⭐",
    tech: "Python, OpenAI API"
  },
  {
    id: 3,
    title: "Restaurant Management System",
    client: "FoodChain Ltd.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=300&h=200&fit=crop",
    budget: "$3,200",
    rating: "⭐⭐⭐⭐",
    tech: "React, MongoDB"
  }
];

export default function ClientDashboard({ navigation, route }) {
  const userData = route?.params?.userData || { name: 'Client', email: 'client@example.com' };

  console.log('ClientDashboard rendering...', userData);
  
  // Professional animations
  const fadeAnim = new Animated.Value(0);
  const slideAnim = new Animated.Value(30);
  const scaleAnim = new Animated.Value(0.95);

  useEffect(() => {
    console.log('ClientDashboard useEffect running...');
    Animated.stagger(200, [
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: false,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 800,
          useNativeDriver: false,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 100,
          friction: 8,
          useNativeDriver: false,
        }),
      ]),
    ]).start();
  }, []);

  
  const getTimeBasedGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  return (
    <Animated.View 
      style={[
        styles.container,
        {
          opacity: fadeAnim,
          transform: [
            { translateY: slideAnim },
            { scale: scaleAnim }
          ]
        }
      ]}
    >
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={styles.animatedContainer}>
          <View style={styles.header}>
            <Text style={styles.welcome}>{getTimeBasedGreeting()}, {userData.name}! 👋</Text>
          </View>
          
          <View style={styles.statsContainer}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>3</Text>
              <Text style={styles.statLabel}>Active Jobs</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>15</Text>
              <Text style={styles.statLabel}>Applications Received</Text>
            </View>
          </View>

          <View style={styles.quickActions}>
            <TouchableOpacity 
              style={styles.primaryAction}
              onPress={() => navigation.navigate('PostJob')}
            >
              <Text style={styles.primaryActionText}>➕ Post New Job</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.secondaryAction}
              onPress={() => navigation.navigate('ManageJobs')}
            >
              <Text style={styles.secondaryActionText}>📋 Manage Jobs</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.recentActivity}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>
            <View style={styles.activityCard}>
              <Text style={styles.activityText}>📝 New job posted: React Developer</Text>
              <Text style={styles.activityTime}>1 hour ago</Text>
            </View>
            <View style={styles.activityCard}>
              <Text style={styles.activityText}>👥 5 new applications received</Text>
              <Text style={styles.activityTime}>3 hours ago</Text>
            </View>
            <View style={styles.activityCard}>
              <Text style={styles.activityText}>✅ Project completed by John D.</Text>
              <Text style={styles.activityTime}>1 day ago</Text>
            </View>
            <View style={styles.activityCard}>
              <Text style={styles.activityText}>💰 Payment processed: $2,500</Text>
              <Text style={styles.activityTime}>2 days ago</Text>
            </View>
            <View style={styles.activityCard}>
              <Text style={styles.activityText}>📋 Job application reviewed</Text>
              <Text style={styles.activityTime}>3 days ago</Text>
            </View>
          </View>

          <View style={styles.recentActivity}>
            <Text style={styles.sectionTitle}>Active Job Postings</Text>
            <View style={styles.activityCard}>
              <Text style={styles.activityText}>⚛️ React Native Developer - 12 applications</Text>
              <Text style={styles.activityTime}>Posted 2 days ago</Text>
            </View>
            <View style={styles.activityCard}>
              <Text style={styles.activityText}>🎨 UI/UX Designer - 8 applications</Text>
              <Text style={styles.activityTime}>Posted 1 week ago</Text>
            </View>
            <View style={styles.activityCard}>
              <Text style={styles.activityText}>🌐 Full Stack Developer - 15 applications</Text>
              <Text style={styles.activityTime}>Posted 3 days ago</Text>
            </View>
          </View>

          <View style={styles.recentActivity}>
            <Text style={styles.sectionTitle}>Project Statistics</Text>
            <View style={styles.activityCard}>
              <Text style={styles.activityText}>📊 Total Projects: 23</Text>
              <Text style={styles.activityTime}>All time</Text>
            </View>
            <View style={styles.activityCard}>
              <Text style={styles.activityText}>✅ Completed: 18</Text>
              <Text style={styles.activityTime}>Success rate: 78%</Text>
            </View>
            <View style={styles.activityCard}>
              <Text style={styles.activityText}>🔄 In Progress: 3</Text>
              <Text style={styles.activityTime}>Active now</Text>
            </View>
            <View style={styles.activityCard}>
              <Text style={styles.activityText}>💰 Total Spent: $45,600</Text>
              <Text style={styles.activityTime}>This year</Text>
            </View>
          </View>

          <View style={styles.recentActivity}>
            <Text style={styles.sectionTitle}>Top Freelancers</Text>
            <View style={styles.activityCard}>
              <Text style={styles.activityText}>👨‍💻 John Smith - React Expert</Text>
              <Text style={styles.activityTime}>⭐ 4.9/5</Text>
            </View>
            <View style={styles.activityCard}>
              <Text style={styles.activityText}>👩‍🎨 Sarah Johnson - UI Designer</Text>
              <Text style={styles.activityTime}>⭐ 4.8/5</Text>
            </View>
            <View style={styles.activityCard}>
              <Text style={styles.activityText}>👨‍💼 Mike Davis - Full Stack</Text>
              <Text style={styles.activityTime}>⭐ 4.7/5</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafe', // Soft blue-white background
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 100,
  },
  animatedContainer: {
    flex: 1,
  },
  header: {
    marginBottom: 32,
    alignItems: 'center',
  },
  welcome: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1e293b',
    textAlign: 'center',
    marginBottom: 32,
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 32,
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 12,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.1)',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
    gap: 15
  },
  statCard: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.1)',
    borderTopWidth: 4,
    borderTopColor: '#6366f1',
  },
  statNumber: {
    fontSize: 28,
    fontWeight: '800',
    color: '#6366f1',
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 14,
    color: '#64748b',
    fontWeight: '600',
    textAlign: 'center',
  },
  quickActions: {
    flexDirection: 'row',
    gap: 15,
    marginBottom: 30
  },
  primaryAction: {
    flex: 1,
    backgroundColor: '#6366f1',
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 20,
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 12,
  },
  primaryActionText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  secondaryAction: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderWidth: 2,
    borderColor: '#6366f1',
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 8,
  },
  secondaryActionText: {
    color: '#6366f1',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  recentActivity: {
    backgroundColor: 'white',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#6366f1',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 12,
    borderWidth: 1,
    borderColor: 'rgba(99, 102, 241, 0.1)',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 20,
    letterSpacing: -0.5,
  },
  activityCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  activityText: {
    fontSize: 15,
    color: '#1e293b',
    flex: 1,
    fontWeight: '500',
  },
  activityTime: {
    fontSize: 13,
    color: '#64748b',
    fontWeight: '500',
  },
  section: {
    marginBottom: 30
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1e293b',
    marginBottom: 20,
    paddingLeft: 5
  },
  newsCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    marginRight: 15,
    width: 280,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    overflow: 'hidden',
  },
  newsImage: {
    width: '100%',
    height: 140
  },
  newsContent: {
    padding: 15
  },
  newsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8
  },
  newsCategory: {
    backgroundColor: '#667eea',
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    overflow: 'hidden'
  },
  newsTime: {
    fontSize: 12,
    color: '#64748b',
    fontWeight: '500'
  },
  newsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 6,
    lineHeight: 20
  },
  newsSummary: {
    fontSize: 14,
    color: '#64748b',
    lineHeight: 18
  },
  projectCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
    flexDirection: 'row',
    height: 100,
  },
  projectImage: {
    width: 120,
    height: '100%'
  },
  projectContent: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between'
  },
  projectTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 4
  },
  projectClient: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 2,
    fontWeight: '500'
  },
  projectTech: {
    fontSize: 12,
    color: '#667eea',
    marginBottom: 6,
    fontWeight: '500'
  },
  projectFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  projectBudget: {
    fontSize: 14,
    fontWeight: '700',
    color: '#059669'
  },
  projectRating: {
    fontSize: 12,
    color: '#f59e0b'
  },
  insightCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  insightTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: 15
  },
  techTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },
  techTag: {
    backgroundColor: '#f1f5f9',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#e2e8f0'
  },
  techTagText: {
    fontSize: 14,
    color: '#475569',
    fontWeight: '600'
  },
  insightText: {
    fontSize: 14,
    color: '#34495e',
    marginBottom: 5,
    lineHeight: 20
  },
  horizontalScrollContent: {
    paddingRight: 20
  }
});
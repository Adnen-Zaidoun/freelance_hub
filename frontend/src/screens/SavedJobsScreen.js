import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';

export default function SavedJobsScreen({ navigation }) {
  const [savedJobs, setSavedJobs] = useState([
    {
      id: 1,
      title: 'React Native E-commerce App',
      budget: '$800 - $1200',
      company: 'TechStart Inc.',
      description: 'Build a complete e-commerce mobile app with payment integration...',
      skills: ['React Native', 'JavaScript', 'API Integration'],
      savedDate: '2 days ago',
      urgent: true,
    },
    {
      id: 2,
      title: 'UI/UX Design for SaaS Platform',
      budget: '$600 - $900',
      company: 'Design Studio Pro',
      description: 'Create modern and intuitive designs for our SaaS dashboard...',
      skills: ['UI/UX Design', 'Figma', 'Prototyping'],
      savedDate: '5 days ago',
      urgent: false,
    },
    {
      id: 3,
      title: 'WordPress Website Development',
      budget: '$400 - $600',
      company: 'Local Business Co.',
      description: 'Develop a responsive WordPress website for local business...',
      skills: ['WordPress', 'PHP', 'CSS'],
      savedDate: '1 week ago',
      urgent: false,
    },
  ]);

  const removeJob = (jobId) => {
    Alert.alert(
      'Remove Job',
      'Are you sure you want to remove this job from your saved list?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Remove', 
          style: 'destructive',
          onPress: () => {
            setSavedJobs(prevJobs => prevJobs.filter(job => job.id !== jobId));
            Alert.alert('Job Removed', 'The job has been removed from your saved list.');
          }
        }
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>❤️ Saved Jobs</Text>
        <Text style={styles.subtitle}>Your bookmarked opportunities</Text>
        <Text style={styles.count}>{savedJobs.length} saved jobs</Text>
      </View>

      <View style={styles.jobsList}>
        {savedJobs.map((job) => (
          <TouchableOpacity 
            key={job.id}
            style={styles.jobCard}
            onPress={() => navigation.navigate('JobDetails', { job })}
          >
            {job.urgent && (
              <View style={styles.urgentBadge}>
                <Text style={styles.urgentText}>🔥 URGENT</Text>
              </View>
            )}
            
            <Text style={styles.jobTitle}>{job.title}</Text>
            <Text style={styles.jobBudget}>{job.budget}</Text>
            <Text style={styles.jobCompany}>🏢 {job.company}</Text>
            <Text style={styles.jobDescription}>{job.description}</Text>
            
            <View style={styles.skillsContainer}>
              {job.skills.map((skill, index) => (
                <View key={index} style={styles.skillTag}>
                  <Text style={styles.skillText}>{skill}</Text>
                </View>
              ))}
            </View>
            
            <View style={styles.jobFooter}>
              <Text style={styles.savedDate}>💾 Saved {job.savedDate}</Text>
              <TouchableOpacity style={styles.removeButton} onPress={() => removeJob(job.id)}>
                <Text style={styles.removeButtonText}>Remove</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {savedJobs.length === 0 && (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>📭</Text>
          <Text style={styles.emptyTitle}>No Saved Jobs</Text>
          <Text style={styles.emptyMessage}>Start browsing jobs and save the ones you like!</Text>
          <TouchableOpacity 
            style={styles.browseButton}
            onPress={() => navigation.navigate('JobsList')}
          >
            <Text style={styles.browseButtonText}>Browse Jobs</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#e67e22',
    padding: 30,
    paddingTop: 60,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
    marginBottom: 5,
  },
  count: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
  },
  jobsList: {
    padding: 15,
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
    elevation: 3,
    position: 'relative',
  },
  urgentBadge: {
    position: 'absolute',
    top: -5,
    right: 10,
    backgroundColor: '#e74c3c',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  urgentText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  jobTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5,
  },
  jobBudget: {
    fontSize: 16,
    color: '#27ae60',
    fontWeight: '600',
    marginBottom: 5,
  },
  jobCompany: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 8,
  },
  jobDescription: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 10,
    lineHeight: 18,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 10,
  },
  skillTag: {
    backgroundColor: '#ecf0f1',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 5,
    marginBottom: 5,
  },
  skillText: {
    fontSize: 12,
    color: '#34495e',
  },
  jobFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  savedDate: {
    fontSize: 12,
    color: '#95a5a6',
  },
  removeButton: {
    backgroundColor: '#e74c3c',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  removeButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
    marginTop: 50,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 15,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
  },
  emptyMessage: {
    fontSize: 14,
    color: '#7f8c8d',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 18,
  },
  browseButton: {
    backgroundColor: '#e67e22',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  browseButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
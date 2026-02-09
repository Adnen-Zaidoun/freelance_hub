import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import ScrollableScreen from '../components/ScrollableScreen';
import FadeInView from '../components/FadeInView';
import { useApp } from '../context/AppContext';

export default function ManageJobsScreen({ navigation }) {
  const { jobs } = useApp();
  const [selectedFilter, setSelectedFilter] = useState('All');
  
  // State for managing jobs locally
  const [managedJobs, setManagedJobs] = useState([
    {
      id: 1,
      title: "React Native Mobile App",
      applications: 5,
      status: "Active",
      budget: "$500 - $1000",
      postedDate: "2 days ago",
      description: "Need a mobile app for e-commerce platform with payment integration, user authentication, and admin panel."
    },
    {
      id: 2,
      title: "Website Redesign", 
      applications: 12,
      status: "Active",
      budget: "$300 - $600",
      postedDate: "1 week ago",
      description: "Looking for a modern website redesign with responsive design and SEO optimization."
    },
    {
      id: 3,
      title: "Logo Design Project",
      applications: 8,
      status: "Completed",
      budget: "$150 - $300",
      postedDate: "2 weeks ago",
      description: "Need a professional logo for startup company with modern and clean design."
    },
    {
      id: 4,
      title: "Full Stack Web Development",
      applications: 3,
      status: "Draft",
      budget: "$1200 - $2500",
      postedDate: "3 days ago",
      description: "Seeking a full stack developer to build a comprehensive web application with React frontend and Node.js backend."
    }
  ]);

  // Combine context jobs with managed jobs
  const allJobs = [...jobs, ...managedJobs];

  const filters = ['All', 'Active', 'Draft', 'Completed', 'Paused'];
  
  const filteredJobs = selectedFilter === 'All' 
    ? allJobs 
    : allJobs.filter(job => job.status === selectedFilter);

  const handleEditJob = (job) => {
    Alert.alert(
      '✏️ Edit Job',
      `Do you want to edit "${job.title}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Edit Job', 
          onPress: () => {
            // Navigate to PostJob screen with job data for editing
            navigation.navigate('PostJob', { 
              job: job,
              isEditing: true 
            });
          }
        }
      ]
    );
  };

  const handleDeleteJob = (job) => {
    Alert.alert(
      '🗑️ Delete Job',
      `Are you sure you want to permanently delete "${job.title}"?\n\nThis action cannot be undone and will remove all applications for this job.`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive', 
          onPress: () => {
            // Remove job from managed jobs
            setManagedJobs(prevJobs => prevJobs.filter(j => j.id !== job.id));
            
            Alert.alert(
              '✅ Job Deleted',
              `"${job.title}" has been successfully deleted.`,
              [{ text: 'OK' }]
            );
          }
        }
      ]
    );
  };

  const handleViewApplications = (job) => {
    if (job.applications === 0) {
      Alert.alert(
        'No Applications Yet',
        `"${job.title}" hasn't received any applications yet. Share your job to get more visibility!`,
        [
          { text: 'OK' },
          { text: 'Share Job', onPress: () => Alert.alert('Share Job', 'Job sharing feature coming soon!') }
        ]
      );
      return;
    }

    navigation.navigate('JobApplications', { job });
  };

  const handleJobAction = (job, action) => {
    switch (action) {
      case 'pause':
        setManagedJobs(prevJobs => 
          prevJobs.map(j => 
            j.id === job.id ? { ...j, status: 'Paused' } : j
          )
        );
        Alert.alert('Job Paused', `"${job.title}" has been paused and is no longer visible to freelancers.`);
        break;
      case 'activate':
        setManagedJobs(prevJobs => 
          prevJobs.map(j => 
            j.id === job.id ? { ...j, status: 'Active' } : j
          )
        );
        Alert.alert('Job Activated', `"${job.title}" is now active and visible to freelancers.`);
        break;
      case 'complete':
        setManagedJobs(prevJobs => 
          prevJobs.map(j => 
            j.id === job.id ? { ...j, status: 'Completed' } : j
          )
        );
        Alert.alert('Job Completed', `"${job.title}" has been marked as completed.`);
        break;
    }
  };

  return (
    <ScrollableScreen>
      <FadeInView>
        <Text style={styles.title}>📋 My Posted Jobs</Text>
        
        {/* Filter Tabs */}
        <View style={styles.filtersContainer}>
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter}
              style={[
                styles.filterButton,
                selectedFilter === filter && styles.activeFilterButton
              ]}
              onPress={() => setSelectedFilter(filter)}
            >
              <Text style={[
                styles.filterText,
                selectedFilter === filter && styles.activeFilterText
              ]}>
                {filter}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Jobs List */}
        {filteredJobs.map((job) => (
          <View key={job.id} style={styles.jobCard}>
            <View style={styles.jobHeader}>
              <Text style={styles.jobTitle}>{job.title}</Text>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(job.status) }]}>
                <Text style={styles.statusText}>{job.status}</Text>
              </View>
            </View>
            
            <Text style={styles.jobBudget}>💰 {job.budget}</Text>
            <Text style={styles.jobDescription} numberOfLines={2}>
              {job.description}
            </Text>
            
            <View style={styles.jobStats}>
              <Text style={styles.applicationsCount}>
                📋 {job.applications} applications
              </Text>
              <Text style={styles.postedDate}>📅 {job.postedDate}</Text>
            </View>
            
            <View style={styles.actionButtons}>
              <TouchableOpacity 
                style={[styles.viewButton, job.applications === 0 && styles.disabledButton]}
                onPress={() => handleViewApplications(job)}
              >
                <Text style={[styles.viewButtonText, job.applications === 0 && styles.disabledText]}>
                  👁️ Applications ({job.applications})
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.editButton}
                onPress={() => handleEditJob(job)}
              >
                <Text style={styles.editButtonText}>✏️ Edit</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.deleteButton}
                onPress={() => handleDeleteJob(job)}
              >
                <Text style={styles.deleteButtonText}>🗑️ Delete</Text>
              </TouchableOpacity>
            </View>

            {/* Additional Actions Row */}
            <View style={styles.additionalActions}>
              {job.status === 'Active' && (
                <TouchableOpacity 
                  style={styles.pauseButton}
                  onPress={() => handleJobAction(job, 'pause')}
                >
                  <Text style={styles.pauseButtonText}>⏸️ Pause Job</Text>
                </TouchableOpacity>
              )}
              
              {job.status === 'Draft' && (
                <TouchableOpacity 
                  style={styles.activateButton}
                  onPress={() => handleJobAction(job, 'activate')}
                >
                  <Text style={styles.activateButtonText}>🚀 Publish Job</Text>
                </TouchableOpacity>
              )}

              {(job.status === 'Active' || job.status === 'Draft') && (
                <TouchableOpacity 
                  style={styles.completeButton}
                  onPress={() => handleJobAction(job, 'complete')}
                >
                  <Text style={styles.completeButtonText}>✅ Mark Complete</Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity 
                style={styles.shareButton}
                onPress={() => Alert.alert('Share Job', `Share "${job.title}" with freelancers!\n\nSharing feature coming soon.`)}
              >
                <Text style={styles.shareButtonText}>📤 Share</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        {filteredJobs.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>📝 No jobs found</Text>
            <Text style={styles.emptySubtext}>
              {selectedFilter === 'All' 
                ? 'Start posting jobs to see them here!'
                : `No ${selectedFilter.toLowerCase()} jobs yet.`
              }
            </Text>
            <TouchableOpacity 
              style={styles.postJobButton}
              onPress={() => navigation.navigate('PostJob')}
            >
              <Text style={styles.postJobButtonText}>➕ Post Your First Job</Text>
            </TouchableOpacity>
          </View>
        )}
      </FadeInView>
    </ScrollableScreen>
  );
}

const getStatusColor = (status) => {
  switch (status) {
    case 'Active': return '#28a745';
    case 'Completed': return '#007bff';
    case 'Draft': return '#ffc107';
    case 'Paused': return '#fd7e14';
    default: return '#6c757d';
  }
};

const styles = StyleSheet.create({
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 20,
    textAlign: 'center'
  },
  filtersContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    paddingHorizontal: 5
  },
  filterButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginHorizontal: 5,
    backgroundColor: '#f8f9fa',
    borderRadius: 20,
    alignItems: 'center'
  },
  activeFilterButton: {
    backgroundColor: '#007bff'
  },
  filterText: {
    fontSize: 14,
    color: '#6c757d',
    fontWeight: '500'
  },
  activeFilterText: {
    color: 'white'
  },
  jobCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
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
    marginBottom: 10
  },
  jobTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    flex: 1,
    marginRight: 10
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12
  },
  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold'
  },
  jobBudget: {
    fontSize: 16,
    color: '#28a745',
    fontWeight: '600',
    marginBottom: 8
  },
  jobDescription: {
    fontSize: 14,
    color: '#6c757d',
    lineHeight: 20,
    marginBottom: 15
  },
  jobStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15
  },
  applicationsCount: {
    fontSize: 14,
    color: '#007bff',
    fontWeight: '500'
  },
  postedDate: {
    fontSize: 14,
    color: '#6c757d'
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  viewButton: {
    flex: 1,
    backgroundColor: '#007bff',
    paddingVertical: 10,
    borderRadius: 8,
    marginRight: 5
  },
  viewButtonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 12
  },
  editButton: {
    flex: 1,
    backgroundColor: '#28a745',
    paddingVertical: 10,
    borderRadius: 8,
    marginHorizontal: 5
  },
  editButtonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 12
  },
  deleteButton: {
    flex: 1,
    backgroundColor: '#dc3545',
    paddingVertical: 10,
    borderRadius: 8,
    marginLeft: 5
  },
  deleteButtonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 12
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40
  },
  emptyText: {
    fontSize: 20,
    color: '#6c757d',
    marginBottom: 10
  },
  emptySubtext: {
    fontSize: 16,
    color: '#6c757d',
    textAlign: 'center',
    marginBottom: 20
  },
  postJobButton: {
    backgroundColor: '#007bff',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25
  },
  postJobButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },
  disabledButton: {
    backgroundColor: '#e9ecef',
    opacity: 0.6
  },
  disabledText: {
    color: '#6c757d'
  },
  additionalActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef'
  },
  pauseButton: {
    backgroundColor: '#ffc107',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 8,
    marginBottom: 5
  },
  pauseButtonText: {
    color: 'white',
    fontSize: 11,
    fontWeight: '600'
  },
  activateButton: {
    backgroundColor: '#28a745',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 8,
    marginBottom: 5
  },
  activateButtonText: {
    color: 'white',
    fontSize: 11,
    fontWeight: '600'
  },
  completeButton: {
    backgroundColor: '#17a2b8',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 8,
    marginBottom: 5
  },
  completeButtonText: {
    color: 'white',
    fontSize: 11,
    fontWeight: '600'
  },
  shareButton: {
    backgroundColor: '#6f42c1',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 8,
    marginBottom: 5
  },
  shareButtonText: {
    color: 'white',
    fontSize: 11,
    fontWeight: '600'
  }
});


import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Modal } from 'react-native';
import ScrollableScreen from '../components/ScrollableScreen';
import FadeInView from '../components/FadeInView';

const mockApplications = [
  {
    id: 1,
    freelancerName: "John Smith",
    avatar: "J",
    proposedBudget: "$750",
    coverLetter: "I have 5+ years of experience in React Native development and have built similar e-commerce apps...",
    skills: ["React Native", "JavaScript", "API Integration"],
    rating: "⭐⭐⭐⭐⭐",
    completedProjects: 23,
    responseTime: "Usually responds in 2 hours",
    appliedDate: "2 hours ago",
    status: "Pending"
  },
  {
    id: 2,
    freelancerName: "Sarah Johnson",
    avatar: "S",
    proposedBudget: "$650",
    coverLetter: "I'm excited about this project! I specialize in mobile app development with focus on user experience...",
    skills: ["React Native", "UI/UX", "Firebase"],
    rating: "⭐⭐⭐⭐⭐",
    completedProjects: 18,
    responseTime: "Usually responds in 1 hour",
    appliedDate: "5 hours ago",
    status: "Pending"
  },
  {
    id: 3,
    freelancerName: "Mike Chen",
    avatar: "M",
    proposedBudget: "$850",
    coverLetter: "I can deliver a high-quality mobile app with all the features you mentioned. My portfolio includes...",
    skills: ["React Native", "Node.js", "MongoDB"],
    rating: "⭐⭐⭐⭐",
    completedProjects: 31,
    responseTime: "Usually responds in 3 hours",
    appliedDate: "1 day ago",
    status: "Pending"
  }
];

export default function JobApplicationsScreen({ navigation, route }) {
  const job = route?.params?.job || { title: "React Native Mobile App" };
  const [applications, setApplications] = useState(mockApplications);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [showApplicationModal, setShowApplicationModal] = useState(false);

  const handleAcceptApplication = (applicationId) => {
    Alert.alert(
      'Accept Application',
      'Are you sure you want to accept this application?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Accept', 
          onPress: () => {
            setApplications(prev => 
              prev.map(app => 
                app.id === applicationId 
                  ? { ...app, status: 'Accepted' }
                  : { ...app, status: app.status === 'Pending' ? 'Rejected' : app.status }
              )
            );
            Alert.alert('Success', 'Application accepted! The freelancer has been notified.');
          }
        }
      ]
    );
  };

  const handleRejectApplication = (applicationId) => {
    Alert.alert(
      'Reject Application',
      'Are you sure you want to reject this application?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Reject', 
          style: 'destructive',
          onPress: () => {
            setApplications(prev => 
              prev.map(app => 
                app.id === applicationId 
                  ? { ...app, status: 'Rejected' }
                  : app
              )
            );
            Alert.alert('Application Rejected', 'The freelancer has been notified.');
          }
        }
      ]
    );
  };

  const viewFullApplication = (application) => {
    setSelectedApplication(application);
    setShowApplicationModal(true);
  };

  return (
    <ScrollableScreen>
      <FadeInView>
        <Text style={styles.title}>📋 Applications for</Text>
        <Text style={styles.jobTitle}>"{job.title}"</Text>
        <Text style={styles.applicationsCount}>{applications.length} Applications Received</Text>
        
        {applications.map((application) => (
          <View key={application.id} style={styles.applicationCard}>
            <View style={styles.applicationHeader}>
              <View style={styles.freelancerInfo}>
                <View style={styles.avatarContainer}>
                  <Text style={styles.avatarText}>{application.avatar}</Text>
                </View>
                <View style={styles.freelancerDetails}>
                  <Text style={styles.freelancerName}>{application.freelancerName}</Text>
                  <Text style={styles.rating}>{application.rating}</Text>
                  <Text style={styles.projectsCount}>{application.completedProjects} projects completed</Text>
                  <Text style={styles.responseTime}>{application.responseTime}</Text>
                </View>
              </View>
              
              <View style={styles.proposalInfo}>
                <Text style={styles.proposedBudget}>{application.proposedBudget}</Text>
                <View style={[styles.statusBadge, { backgroundColor: getStatusColor(application.status) }]}>
                  <Text style={styles.statusText}>{application.status}</Text>
                </View>
              </View>
            </View>
            
            <Text style={styles.coverLetterLabel}>Cover Letter:</Text>
            <Text style={styles.coverLetter} numberOfLines={3}>
              {application.coverLetter}
            </Text>
            
            <View style={styles.skillsContainer}>
              {application.skills.map((skill, index) => (
                <View key={index} style={styles.skillTag}>
                  <Text style={styles.skillText}>{skill}</Text>
                </View>
              ))}
            </View>
            
            <Text style={styles.appliedDate}>Applied {application.appliedDate}</Text>
            
            <View style={styles.actionButtons}>
              <TouchableOpacity 
                style={styles.viewButton}
                onPress={() => viewFullApplication(application)}
              >
                <Text style={styles.viewButtonText}>👁️ View Full</Text>
              </TouchableOpacity>
              
              {application.status === 'Pending' && (
                <>
                  <TouchableOpacity 
                    style={styles.acceptButton}
                    onPress={() => handleAcceptApplication(application.id)}
                  >
                    <Text style={styles.acceptButtonText}>✅ Accept</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity 
                    style={styles.rejectButton}
                    onPress={() => handleRejectApplication(application.id)}
                  >
                    <Text style={styles.rejectButtonText}>❌ Reject</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          </View>
        ))}

        {/* Full Application Modal */}
        <Modal
          visible={showApplicationModal}
          animationType="slide"
          presentationStyle="pageSheet"
        >
          <View style={styles.modalContainer}>
            <ScrollView style={styles.modalContent}>
              {selectedApplication && (
                <>
                  <Text style={styles.modalTitle}>Full Application</Text>
                  <Text style={styles.modalFreelancerName}>{selectedApplication.freelancerName}</Text>
                  
                  <Text style={styles.modalSectionTitle}>Proposed Budget:</Text>
                  <Text style={styles.modalBudget}>{selectedApplication.proposedBudget}</Text>
                  
                  <Text style={styles.modalSectionTitle}>Cover Letter:</Text>
                  <Text style={styles.modalCoverLetter}>{selectedApplication.coverLetter}</Text>
                  
                  <Text style={styles.modalSectionTitle}>Skills:</Text>
                  <View style={styles.skillsContainer}>
                    {selectedApplication.skills.map((skill, index) => (
                      <View key={index} style={styles.skillTag}>
                        <Text style={styles.skillText}>{skill}</Text>
                      </View>
                    ))}
                  </View>
                </>
              )}
            </ScrollView>
            
            <View style={styles.modalActions}>
              <TouchableOpacity 
                style={styles.closeButton}
                onPress={() => setShowApplicationModal(false)}
              >
                <Text style={styles.closeButtonText}>Close</Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </FadeInView>
    </ScrollableScreen>
  );
}

const getStatusColor = (status) => {
  switch (status) {
    case 'Accepted': return '#28a745';
    case 'Rejected': return '#dc3545';
    case 'Pending': return '#ffc107';
    default: return '#6c757d';
  }
};

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 5
  },
  jobTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007bff',
    textAlign: 'center',
    marginBottom: 10
  },
  applicationsCount: {
    fontSize: 16,
    color: '#6c757d',
    textAlign: 'center',
    marginBottom: 20
  },
  applicationCard: {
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
  applicationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15
  },
  freelancerInfo: {
    flexDirection: 'row',
    flex: 1
  },
  avatarContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#007bff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15
  },
  avatarText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold'
  },
  freelancerDetails: {
    flex: 1
  },
  freelancerName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 2
  },
  rating: {
    fontSize: 14,
    marginBottom: 2
  },
  projectsCount: {
    fontSize: 12,
    color: '#6c757d',
    marginBottom: 2
  },
  responseTime: {
    fontSize: 12,
    color: '#28a745'
  },
  proposalInfo: {
    alignItems: 'flex-end'
  },
  proposedBudget: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#28a745',
    marginBottom: 5
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12
  },
  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold'
  },
  coverLetterLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 5
  },
  coverLetter: {
    fontSize: 14,
    color: '#6c757d',
    lineHeight: 20,
    marginBottom: 15
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 10
  },
  skillTag: {
    backgroundColor: '#e9ecef',
    borderRadius: 15,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 5
  },
  skillText: {
    fontSize: 12,
    color: '#495057',
    fontWeight: '500'
  },
  appliedDate: {
    fontSize: 12,
    color: '#6c757d',
    marginBottom: 15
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
  acceptButton: {
    flex: 1,
    backgroundColor: '#28a745',
    paddingVertical: 10,
    borderRadius: 8,
    marginHorizontal: 5
  },
  acceptButtonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 12
  },
  rejectButton: {
    flex: 1,
    backgroundColor: '#dc3545',
    paddingVertical: 10,
    borderRadius: 8,
    marginLeft: 5
  },
  rejectButtonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 12
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa'
  },
  modalContent: {
    flex: 1,
    padding: 20
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 20
  },
  modalFreelancerName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007bff',
    textAlign: 'center',
    marginBottom: 20
  },
  modalSectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
    marginTop: 15
  },
  modalBudget: {
    fontSize: 18,
    color: '#28a745',
    fontWeight: 'bold'
  },
  modalCoverLetter: {
    fontSize: 14,
    color: '#6c757d',
    lineHeight: 22
  },
  modalActions: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#e9ecef'
  },
  closeButton: {
    backgroundColor: '#6c757d',
    paddingVertical: 15,
    borderRadius: 8
  },
  closeButtonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold'
  }
});
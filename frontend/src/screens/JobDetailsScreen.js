import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Modal, TextInput } from 'react-native';
import AnimatedButton from '../components/AnimatedButton';

export default function JobDetailsScreen({ navigation, route }) {
  const { job } = route.params;
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [proposal, setProposal] = useState('');
  const [proposedBudget, setProposedBudget] = useState('');
  const [timeline, setTimeline] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  const handleApplyJob = () => {
    if (!proposal.trim() || !proposedBudget.trim() || !timeline.trim()) {
      Alert.alert('Missing Information', 'Please fill in all required fields.');
      return;
    }

    Alert.alert(
      'Application Submitted! 🎉',
      'Your proposal has been sent to the client. You will be notified if they are interested.',
      [
        { 
          text: 'View My Applications', 
          onPress: () => {
            setShowApplyModal(false);
            navigation.navigate('MyApplications');
          }
        },
        { 
          text: 'Browse More Jobs', 
          onPress: () => {
            setShowApplyModal(false);
            navigation.goBack();
          }
        }
      ]
    );
  };

  const handleSaveJob = () => {
    setIsSaved(!isSaved);
    Alert.alert(
      isSaved ? 'Job Removed' : 'Job Saved! 💾',
      isSaved ? 'Job removed from your saved list.' : 'Job added to your saved list. You can find it in your profile.',
      [{ text: 'OK' }]
    );
  };

  const handleContactClient = () => {
    Alert.alert(
      'Contact Client',
      'This feature will allow you to send a message to the client.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Send Message', onPress: () => navigation.navigate('Messages') }
      ]
    );
  };

  const renderSkillTag = (skill, index) => (
    <View key={index} style={styles.skillTag}>
      <Text style={styles.skillText}>{skill}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <Text style={styles.jobTitle}>{job.title}</Text>
            {job.verified && <Text style={styles.verifiedBadge}>✅ Verified Client</Text>}
          </View>
          <View style={styles.budgetContainer}>
            <Text style={styles.budgetLabel}>Budget</Text>
            <Text style={styles.budgetAmount}>{job.budget}</Text>
          </View>
        </View>

        {/* Company Info */}
        <View style={styles.companySection}>
          <View style={styles.companyHeader}>
            <View style={styles.companyAvatar}>
              <Text style={styles.companyInitial}>{job.company.charAt(0)}</Text>
            </View>
            <View style={styles.companyInfo}>
              <Text style={styles.companyName}>{job.company}</Text>
              <View style={styles.companyMeta}>
                <Text style={styles.companyRating}>⭐ {job.clientRating} rating</Text>
                <Text style={styles.companyLocation}>📍 {job.location}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Job Meta */}
        <View style={styles.metaSection}>
          <View style={styles.metaItem}>
            <Text style={styles.metaIcon}>⏱️</Text>
            <View>
              <Text style={styles.metaLabel}>Duration</Text>
              <Text style={styles.metaValue}>{job.duration}</Text>
            </View>
          </View>
          <View style={styles.metaItem}>
            <Text style={styles.metaIcon}>📝</Text>
            <View>
              <Text style={styles.metaLabel}>Proposals</Text>
              <Text style={styles.metaValue}>{job.proposals} submitted</Text>
            </View>
          </View>
          <View style={styles.metaItem}>
            <Text style={styles.metaIcon}>🕒</Text>
            <View>
              <Text style={styles.metaLabel}>Posted</Text>
              <Text style={styles.metaValue}>{job.postedTime}</Text>
            </View>
          </View>
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📋 Project Description</Text>
          <Text style={styles.description}>{job.description}</Text>
        </View>

        {/* Skills Required */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🛠️ Skills Required</Text>
          <View style={styles.skillsContainer}>
            {job.skills.map(renderSkillTag)}
          </View>
        </View>

        {/* Additional Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ℹ️ Additional Information</Text>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Experience Level:</Text>
            <Text style={styles.detailValue}>Intermediate to Expert</Text>
          </View>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Project Type:</Text>
            <Text style={styles.detailValue}>Fixed Price</Text>
          </View>
          <View style={styles.detailItem}>
            <Text style={styles.detailLabel}>Remote Work:</Text>
            <Text style={styles.detailValue}>Yes, fully remote</Text>
          </View>
        </View>

        {/* Similar Jobs */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔍 Similar Jobs</Text>
          <Text style={styles.similarJobsText}>
            • React Native Food Delivery App - $1000-$2000{'\n'}
            • Mobile Banking Application - $1500-$3000{'\n'}
            • Social Media App Development - $800-$1800
          </Text>
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.actionContainer}>
        <View style={styles.actionRow}>
          <TouchableOpacity 
            style={[styles.secondaryButton, isSaved && styles.savedButton]}
            onPress={handleSaveJob}
          >
            <Text style={[styles.secondaryButtonText, isSaved && styles.savedButtonText]}>
              {isSaved ? '💾 Saved' : '🤍 Save Job'}
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.secondaryButton}
            onPress={handleContactClient}
          >
            <Text style={styles.secondaryButtonText}>💬 Contact</Text>
          </TouchableOpacity>
        </View>

        <AnimatedButton
          style={styles.applyButton}
          onPress={() => setShowApplyModal(true)}
        >
          <Text style={styles.applyButtonText}>🚀 Apply for this Job</Text>
        </AnimatedButton>
      </View>

      {/* Apply Modal */}
      <Modal
        visible={showApplyModal}
        animationType="slide"
        presentationStyle="pageSheet"
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>📝 Submit Your Proposal</Text>
            <TouchableOpacity 
              style={styles.closeButton}
              onPress={() => setShowApplyModal(false)}
            >
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalContent}>
            <View style={styles.modalSection}>
              <Text style={styles.modalLabel}>Cover Letter *</Text>
              <TextInput
                style={styles.modalTextArea}
                placeholder="Explain why you're the perfect fit for this project..."
                value={proposal}
                onChangeText={setProposal}
                multiline
                numberOfLines={6}
                textAlignVertical="top"
              />
            </View>

            <View style={styles.modalSection}>
              <Text style={styles.modalLabel}>Your Proposed Budget *</Text>
              <TextInput
                style={styles.modalInput}
                placeholder="e.g. $800"
                value={proposedBudget}
                onChangeText={setProposedBudget}
              />
            </View>

            <View style={styles.modalSection}>
              <Text style={styles.modalLabel}>Estimated Timeline *</Text>
              <TextInput
                style={styles.modalInput}
                placeholder="e.g. 4 weeks"
                value={timeline}
                onChangeText={setTimeline}
              />
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity 
                style={styles.modalCancelButton}
                onPress={() => setShowApplyModal(false)}
              >
                <Text style={styles.modalCancelText}>Cancel</Text>
              </TouchableOpacity>
              
              <AnimatedButton
                style={styles.modalSubmitButton}
                onPress={handleApplyJob}
              >
                <Text style={styles.modalSubmitText}>Submit Proposal</Text>
              </AnimatedButton>
            </View>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  header: {
    backgroundColor: 'white',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e1e8ed',
  },
  titleContainer: {
    marginBottom: 15,
  },
  jobTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 8,
    lineHeight: 28,
  },
  verifiedBadge: {
    fontSize: 14,
    color: '#27ae60',
    fontWeight: '600',
  },
  budgetContainer: {
    alignItems: 'flex-end',
  },
  budgetLabel: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 4,
  },
  budgetAmount: {
    fontSize: 20,
    fontWeight: '700',
    color: '#27ae60',
  },
  companySection: {
    backgroundColor: 'white',
    padding: 20,
    marginTop: 10,
  },
  companyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  companyAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#3498db',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  companyInitial: {
    fontSize: 20,
    fontWeight: '700',
    color: 'white',
  },
  companyInfo: {
    flex: 1,
  },
  companyName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4,
  },
  companyMeta: {
    flexDirection: 'row',
    gap: 15,
  },
  companyRating: {
    fontSize: 14,
    color: '#f39c12',
    fontWeight: '500',
  },
  companyLocation: {
    fontSize: 14,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  metaSection: {
    backgroundColor: 'white',
    padding: 20,
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  metaItem: {
    alignItems: 'center',
    flex: 1,
  },
  metaIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  metaLabel: {
    fontSize: 12,
    color: '#7f8c8d',
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: 4,
  },
  metaValue: {
    fontSize: 14,
    color: '#2c3e50',
    fontWeight: '600',
    textAlign: 'center',
  },
  section: {
    backgroundColor: 'white',
    padding: 20,
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 15,
  },
  description: {
    fontSize: 16,
    color: '#34495e',
    lineHeight: 24,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillTag: {
    backgroundColor: '#ecf0f1',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
  },
  skillText: {
    fontSize: 14,
    color: '#2c3e50',
    fontWeight: '500',
  },
  detailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f3f4',
  },
  detailLabel: {
    fontSize: 15,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 15,
    color: '#2c3e50',
    fontWeight: '600',
  },
  similarJobsText: {
    fontSize: 15,
    color: '#34495e',
    lineHeight: 22,
  },
  actionContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'white',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#e1e8ed',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 15,
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: '#ecf0f1',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
  savedButton: {
    backgroundColor: '#d5f4e6',
  },
  secondaryButtonText: {
    fontSize: 14,
    color: '#2c3e50',
    fontWeight: '600',
  },
  savedButtonText: {
    color: '#27ae60',
  },
  applyButton: {
    backgroundColor: '#3498db',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#3498db',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  applyButtonText: {
    fontSize: 18,
    color: 'white',
    fontWeight: '700',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e1e8ed',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2c3e50',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#ecf0f1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 18,
    color: '#7f8c8d',
    fontWeight: '600',
  },
  modalContent: {
    flex: 1,
    padding: 20,
  },
  modalSection: {
    marginBottom: 20,
  },
  modalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 8,
  },
  modalInput: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e1e8ed',
  },
  modalTextArea: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e1e8ed',
    height: 120,
    textAlignVertical: 'top',
  },
  modalActions: {
    flexDirection: 'row',
    gap: 15,
    marginTop: 20,
    marginBottom: 40,
  },
  modalCancelButton: {
    flex: 1,
    backgroundColor: '#ecf0f1',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  modalCancelText: {
    fontSize: 16,
    color: '#7f8c8d',
    fontWeight: '600',
  },
  modalSubmitButton: {
    flex: 2,
    backgroundColor: '#27ae60',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  modalSubmitText: {
    fontSize: 16,
    color: 'white',
    fontWeight: '700',
  },
});
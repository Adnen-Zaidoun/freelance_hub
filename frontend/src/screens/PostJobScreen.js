import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
import { useApp } from '../context/AppContext';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS } from '../constants/theme';

export default function PostJobScreen({ navigation, route }) {
  const { addJob } = useApp();
  const editingJob = route?.params?.job;
  const isEditing = route?.params?.isEditing || false;
  
  const [jobTitle, setJobTitle] = useState(editingJob?.title || '');
  const [jobDescription, setJobDescription] = useState(editingJob?.description || '');
  const [budget, setBudget] = useState(editingJob?.budget || '');
  const [duration, setDuration] = useState(editingJob?.duration || '');
  const [skills, setSkills] = useState(editingJob?.skills?.join(', ') || '');
  const [category, setCategory] = useState(editingJob?.category || '');
  const [experienceLevel, setExperienceLevel] = useState(editingJob?.experienceLevel || '');
  const [projectType, setProjectType] = useState(editingJob?.projectType || '');
  const [location, setLocation] = useState(editingJob?.location || '');
  const [attachments, setAttachments] = useState(editingJob?.attachments || '');
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!jobTitle.trim()) {
      newErrors.jobTitle = 'Job title is required';
    } else if (jobTitle.trim().length < 5) {
      newErrors.jobTitle = 'Job title must be at least 5 characters';
    }
    
    if (!jobDescription.trim()) {
      newErrors.jobDescription = 'Job description is required';
    } else if (jobDescription.trim().length < 20) {
      newErrors.jobDescription = 'Job description must be at least 20 characters';
    }
    
    if (!budget.trim()) {
      newErrors.budget = 'Budget range is required';
    } else if (!/^\$?\d+(\s*-\s*\$?\d+)?$/.test(budget.trim())) {
      newErrors.budget = 'Please enter a valid budget range (e.g. $500 - $1000)';
    }
    
    if (!duration.trim()) {
      newErrors.duration = 'Project duration is required';
    } else if (duration.trim().length < 3) {
      newErrors.duration = 'Please provide a more detailed duration';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePostJob = () => {
    if (!validateForm()) return;

    const newJob = {
      title: jobTitle,
      description: jobDescription,
      budget: budget,
      duration: duration,
      skills: skills.split(',').map(s => s.trim()).filter(s => s),
      company: 'Your Company',
      location: 'Remote',
      postedTime: 'Just now'
    };
    
    addJob(newJob);

    Alert.alert(
      isEditing ? 'Job Updated Successfully! ✅' : 'Job Posted Successfully! 🎉',
      isEditing 
        ? 'Your job has been updated and the changes are now live.'
        : 'Your job has been posted and is now visible to freelancers.',
      [{ text: 'OK', onPress: () => navigation.goBack() }]
    );
  };

  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={true}
      keyboardShouldPersistTaps="handled"
      bounces={true}
      nestedScrollEnabled={true}
    >
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>
            {isEditing ? '✏️ Edit Job' : '📝 Post a New Job'}
          </Text>
          <Text style={styles.subtitle}>
            {isEditing 
              ? 'Update your job details and requirements'
              : 'Find the perfect freelancer for your project'
            }
          </Text>
        </View>

        <Card style={styles.form}>
          <Input
            label="Job Title *"
            placeholder="e.g. React Native Mobile App Development"
            value={jobTitle}
            onChangeText={setJobTitle}
            error={errors.jobTitle}
          />

          <Input
            label="Job Description *"
            placeholder="Describe your project in detail..."
            value={jobDescription}
            onChangeText={setJobDescription}
            multiline
            numberOfLines={4}
            error={errors.jobDescription}
          />

          <Input
            label="Budget Range *"
            placeholder="e.g. $500 - $1000"
            value={budget}
            onChangeText={setBudget}
            error={errors.budget}
            leftIcon={<Text style={styles.currencyIcon}>💰</Text>}
          />

          <Input
            label="Project Duration *"
            placeholder="e.g. 2-3 weeks"
            value={duration}
            onChangeText={setDuration}
            error={errors.duration}
            leftIcon={<Text style={styles.currencyIcon}>⏰</Text>}
          />

          <Input
            label="Required Skills"
            placeholder="e.g. React Native, JavaScript, Firebase"
            value={skills}
            onChangeText={setSkills}
            helperText="Separate skills with commas"
            leftIcon={<Text style={styles.currencyIcon}>🛠️</Text>}
          />

          <Input
            label="Project Category"
            placeholder="e.g. Mobile Development, Web Development, Design"
            value={category}
            onChangeText={setCategory}
            leftIcon={<Text style={styles.currencyIcon}>📂</Text>}
          />

          <Input
            label="Experience Level Required"
            placeholder="e.g. Beginner, Intermediate, Expert"
            value={experienceLevel}
            onChangeText={setExperienceLevel}
            leftIcon={<Text style={styles.currencyIcon}>⭐</Text>}
          />

          <Input
            label="Project Type"
            placeholder="e.g. Fixed Price, Hourly Rate"
            value={projectType}
            onChangeText={setProjectType}
            leftIcon={<Text style={styles.currencyIcon}>💼</Text>}
          />

          <Input
            label="Location Preference"
            placeholder="e.g. Remote, On-site, Hybrid"
            value={location}
            onChangeText={setLocation}
            leftIcon={<Text style={styles.currencyIcon}>📍</Text>}
          />

          <Input
            label="Additional Requirements"
            placeholder="Any additional requirements, portfolio examples, or specific qualifications..."
            value={attachments}
            onChangeText={setAttachments}
            multiline
            numberOfLines={3}
            leftIcon={<Text style={styles.currencyIcon}>📋</Text>}
          />

          {/* Tips Section */}
          <View style={styles.tipsSection}>
            <Text style={styles.tipsTitle}>💡 Tips for a Great Job Post</Text>
            
            <View style={styles.tipItem}>
              <Text style={styles.tipIcon}>✅</Text>
              <Text style={styles.tipText}>Be specific about your requirements and expectations</Text>
            </View>
            
            <View style={styles.tipItem}>
              <Text style={styles.tipIcon}>💰</Text>
              <Text style={styles.tipText}>Set a realistic budget based on project complexity</Text>
            </View>
            
            <View style={styles.tipItem}>
              <Text style={styles.tipIcon}>📝</Text>
              <Text style={styles.tipText}>Include examples or references if possible</Text>
            </View>
            
            <View style={styles.tipItem}>
              <Text style={styles.tipIcon}>⏰</Text>
              <Text style={styles.tipText}>Provide a clear timeline and milestones</Text>
            </View>
            
            <View style={styles.tipItem}>
              <Text style={styles.tipIcon}>🎯</Text>
              <Text style={styles.tipText}>List the most important skills first</Text>
            </View>
          </View>

          <View style={styles.buttonContainer}>
            <Button
              variant="primary"
              size="lg"
              onPress={handlePostJob}
              style={styles.postButton}
            >
              {isEditing ? '✅ Update Job' : '🚀 Post Job'}
            </Button>

            <Button
              variant="outline"
              size="md"
              onPress={() => navigation.goBack()}
              style={styles.cancelButton}
            >
              Cancel
            </Button>
          </View>
        </Card>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingBottom: 150,
    flexGrow: 1,
  },
  content: {
    padding: SPACING.lg,
  },
  header: {
    marginBottom: SPACING.xl,
  },
  title: {
    fontSize: TYPOGRAPHY['2xl'],
    fontWeight: TYPOGRAPHY.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: TYPOGRAPHY.base,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  form: {
    marginBottom: SPACING.lg,
  },
  currencyIcon: {
    fontSize: 16,
  },
  buttonContainer: {
    marginTop: SPACING.xl,
    marginBottom: SPACING['2xl'],
    gap: SPACING.md,
  },
  postButton: {
    marginBottom: SPACING.md,
  },
  cancelButton: {
    // Custom styles if needed
  },
  tipsSection: {
    backgroundColor: COLORS.gray50,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.lg,
    marginTop: SPACING.lg,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.gray200,
  },
  tipsTitle: {
    fontSize: TYPOGRAPHY.lg,
    fontWeight: TYPOGRAPHY.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
    textAlign: 'center',
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: SPACING.sm,
  },
  tipIcon: {
    fontSize: 16,
    marginRight: SPACING.sm,
    marginTop: 2,
  },
  tipText: {
    fontSize: TYPOGRAPHY.sm,
    color: COLORS.textSecondary,
    flex: 1,
    lineHeight: TYPOGRAPHY.lineHeight.normal * TYPOGRAPHY.sm,
  },
});
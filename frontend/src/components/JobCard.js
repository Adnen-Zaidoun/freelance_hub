import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Card from './Card';
import Button from './Button';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS } from '../constants/theme';

export default function JobCard({ 
  job, 
  onPress, 
  onSave, 
  onApply,
  style,
  ...props 
}) {
  const {
    title,
    company,
    budget,
    location,
    postedTime,
    description,
    skills = [],
    proposals,
    verified,
    clientRating
  } = job;

  return (
    <Card style={[styles.container, style]} shadow="md" {...props}>
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.title} numberOfLines={2}>
              {title}
            </Text>
            <View style={styles.companyRow}>
              <Text style={styles.company}>{company}</Text>
              {verified && <Text style={styles.verifiedBadge}>✓</Text>}
              {clientRating && (
                <View style={styles.ratingContainer}>
                  <Text style={styles.rating}>⭐ {clientRating}</Text>
                </View>
              )}
            </View>
          </View>
          <TouchableOpacity style={styles.saveButton} onPress={onSave}>
            <Text style={styles.saveIcon}>🤍</Text>
          </TouchableOpacity>
        </View>

        {/* Budget & Location */}
        <View style={styles.metaRow}>
          <View style={styles.budgetContainer}>
            <Text style={styles.budget}>{budget}</Text>
          </View>
          <View style={styles.locationContainer}>
            <Text style={styles.location}>📍 {location}</Text>
          </View>
          <Text style={styles.postedTime}>{postedTime}</Text>
        </View>

        {/* Description */}
        <Text style={styles.description} numberOfLines={3}>
          {description}
        </Text>

        {/* Skills */}
        {skills.length > 0 && (
          <View style={styles.skillsContainer}>
            {skills.slice(0, 4).map((skill, index) => (
              <View key={index} style={styles.skillTag}>
                <Text style={styles.skillText}>{skill}</Text>
              </View>
            ))}
            {skills.length > 4 && (
              <Text style={styles.moreSkills}>+{skills.length - 4} more</Text>
            )}
          </View>
        )}

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.proposals}>
            {proposals} proposal{proposals !== 1 ? 's' : ''}
          </Text>
          <Button
            variant="primary"
            size="sm"
            onPress={onApply}
            style={styles.applyButton}
          >
            Apply Now
          </Button>
        </View>
      </TouchableOpacity>
    </Card>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: SPACING.md,
  },
  
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: SPACING.sm,
  },
  
  headerLeft: {
    flex: 1,
    marginRight: SPACING.sm,
  },
  
  title: {
    fontSize: TYPOGRAPHY.lg,
    fontWeight: TYPOGRAPHY.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  
  companyRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  company: {
    fontSize: TYPOGRAPHY.sm,
    color: COLORS.textSecondary,
    marginRight: SPACING.xs,
  },
  
  verifiedBadge: {
    fontSize: 12,
    color: COLORS.success,
    backgroundColor: `${COLORS.success}20`,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: BORDER_RADIUS.sm,
    marginRight: SPACING.xs,
  },
  
  ratingContainer: {
    backgroundColor: COLORS.gray50,
    paddingHorizontal: SPACING.xs,
    paddingVertical: 2,
    borderRadius: BORDER_RADIUS.sm,
  },
  
  rating: {
    fontSize: TYPOGRAPHY.xs,
    color: COLORS.textSecondary,
  },
  
  saveButton: {
    padding: SPACING.xs,
  },
  
  saveIcon: {
    fontSize: 20,
  },
  
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
    flexWrap: 'wrap',
  },
  
  budgetContainer: {
    backgroundColor: `${COLORS.success}20`,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.md,
    marginRight: SPACING.sm,
  },
  
  budget: {
    fontSize: TYPOGRAPHY.sm,
    fontWeight: TYPOGRAPHY.semibold,
    color: COLORS.success,
  },
  
  locationContainer: {
    marginRight: SPACING.sm,
  },
  
  location: {
    fontSize: TYPOGRAPHY.sm,
    color: COLORS.textSecondary,
  },
  
  postedTime: {
    fontSize: TYPOGRAPHY.xs,
    color: COLORS.textTertiary,
  },
  
  description: {
    fontSize: TYPOGRAPHY.sm,
    color: COLORS.textSecondary,
    lineHeight: TYPOGRAPHY.lineHeight.relaxed * TYPOGRAPHY.sm,
    marginBottom: SPACING.md,
  },
  
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: SPACING.md,
  },
  
  skillTag: {
    backgroundColor: COLORS.gray100,
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.md,
    marginRight: SPACING.xs,
    marginBottom: SPACING.xs,
  },
  
  skillText: {
    fontSize: TYPOGRAPHY.xs,
    color: COLORS.textSecondary,
    fontWeight: TYPOGRAPHY.medium,
  },
  
  moreSkills: {
    fontSize: TYPOGRAPHY.xs,
    color: COLORS.textTertiary,
    alignSelf: 'center',
    marginLeft: SPACING.xs,
  },
  
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  
  proposals: {
    fontSize: TYPOGRAPHY.sm,
    color: COLORS.textTertiary,
  },
  
  applyButton: {
    paddingHorizontal: SPACING.lg,
  },
});
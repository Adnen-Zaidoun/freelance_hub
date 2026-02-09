import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, FlatList } from 'react-native';
import { useApp } from '../context/AppContext';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
import JobCard from '../components/JobCard';
import LoadingState from '../components/LoadingState';
import EmptyState from '../components/EmptyState';
import SafeScreen from '../components/SafeScreen';
import Header from '../components/Header';
import Icon from '../components/Icon';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS } from '../constants/theme';

export default function JobsList({ navigation }) {
  const { jobs, loading, error, clearError } = useApp();
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');

  // Show loading state
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>🔍 Loading jobs...</Text>
      </View>
    );
  }

  // Show error state
  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>❌ Error: {error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={clearError}>
          <Text style={styles.retryButtonText}>🔄 Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Enhanced mock jobs data
  const contextJobs = Array.isArray(jobs) ? jobs : [];
  const allJobs = [
    ...contextJobs,
    {
      id: 1,
      title: "React Native E-commerce App",
      budget: "$800 - $1500",
      description: "Looking for an experienced React Native developer to build a complete e-commerce mobile application with payment integration, user authentication, and admin panel.",
      skills: ["React Native", "JavaScript", "Firebase", "Payment Integration"],
      postedTime: "2 hours ago",
      company: "TechStart Inc.",
      location: "Remote",
      duration: "4-6 weeks",
      proposals: 12,
      clientRating: 4.8,
      verified: true
    },
    {
      id: 2,
      title: "UI/UX Design for SaaS Platform",
      budget: "$600 - $1200",
      description: "Need a talented UI/UX designer to redesign our SaaS platform interface. Must have experience with modern design principles and user research.",
      skills: ["UI/UX Design", "Figma", "Prototyping", "User Research"],
      postedTime: "5 hours ago",
      company: "CloudSoft Solutions",
      location: "Remote",
      duration: "3-4 weeks",
      proposals: 8,
      clientRating: 4.9,
      verified: true
    },
    {
      id: 3,
      title: "Full Stack Web Development",
      budget: "$1200 - $2500",
      description: "Seeking a full stack developer to build a comprehensive web application with React frontend and Node.js backend. Database design and API development required.",
      skills: ["React", "Node.js", "MongoDB", "API Development"],
      postedTime: "1 day ago",
      company: "Digital Agency Pro",
      location: "Remote",
      duration: "6-8 weeks",
      proposals: 15,
      clientRating: 4.7,
      verified: false
    },
    {
      id: 4,
      title: "Mobile Game Development",
      budget: "$2000 - $4000",
      description: "Looking for Unity developer to create an engaging mobile puzzle game with multiplayer features and in-app purchases.",
      skills: ["Unity", "C#", "Game Development", "Mobile"],
      postedTime: "2 days ago",
      company: "GameStudio X",
      location: "Remote",
      duration: "8-12 weeks",
      proposals: 6,
      clientRating: 4.6,
      verified: true
    },
    {
      id: 5,
      title: "WordPress Website Redesign",
      budget: "$300 - $800",
      description: "Need to redesign existing WordPress website with modern theme, better performance, and mobile responsiveness.",
      skills: ["WordPress", "PHP", "CSS", "Responsive Design"],
      postedTime: "3 days ago",
      company: "Local Business Hub",
      location: "Remote",
      duration: "2-3 weeks",
      proposals: 20,
      clientRating: 4.5,
      verified: false
    }
  ];

  const filters = ['All', 'React Native', 'Web Development', 'Design', 'Mobile', 'WordPress'];
  const sortOptions = [
    { key: 'newest', label: 'Newest First' },
    { key: 'budget_high', label: 'Highest Budget' },
    { key: 'budget_low', label: 'Lowest Budget' },
    { key: 'proposals', label: 'Fewest Proposals' }
  ];

  // Filter and search logic
  const filteredJobs = allJobs.filter(job => {
    if (!job || !job.skills || !Array.isArray(job.skills)) {
      return false;
    }

    // Filter by category
    const matchesFilter = selectedFilter === 'All' || 
      job.skills.some(skill => 
        skill && skill.toLowerCase().includes(selectedFilter.toLowerCase())
      );
    
    // Filter by search query
    const matchesSearch = searchQuery === '' ||
      (job.title && job.title.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (job.description && job.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (job.company && job.company.toLowerCase().includes(searchQuery.toLowerCase())) ||
      job.skills.some(skill => 
        skill && skill.toLowerCase().includes(searchQuery.toLowerCase())
      );
    
    return matchesFilter && matchesSearch;
  });

  // Sort jobs
  const sortedJobs = [...filteredJobs].sort((a, b) => {
    switch (sortBy) {
      case 'budget_high':
        const budgetA = parseInt(a.budget.match(/\d+/g)?.[1] || a.budget.match(/\d+/g)?.[0] || '0');
        const budgetB = parseInt(b.budget.match(/\d+/g)?.[1] || b.budget.match(/\d+/g)?.[0] || '0');
        return budgetB - budgetA;
      case 'budget_low':
        const budgetA2 = parseInt(a.budget.match(/\d+/g)?.[0] || '0');
        const budgetB2 = parseInt(b.budget.match(/\d+/g)?.[0] || '0');
        return budgetA2 - budgetB2;
      case 'proposals':
        return (a.proposals || 0) - (b.proposals || 0);
      default: // newest
        return new Date(b.postedTime) - new Date(a.postedTime);
    }
  });

  const renderJobCard = ({ item }) => (
    <TouchableOpacity 
      style={styles.jobCard}
      onPress={() => navigation.navigate('JobDetails', { job: item })}
    >
      <View style={styles.jobHeader}>
        <View style={styles.jobTitleContainer}>
          <Text style={styles.jobTitle}>{item.title}</Text>
          {item.verified && <Text style={styles.verifiedBadge}>✅</Text>}
        </View>
        <Text style={styles.jobBudget}>{item.budget}</Text>
      </View>

      <View style={styles.jobMeta}>
        <Text style={styles.jobCompany}>🏢 {item.company}</Text>
        <Text style={styles.jobLocation}>📍 {item.location}</Text>
        <Text style={styles.jobDuration}>⏱️ {item.duration}</Text>
      </View>

      <Text style={styles.jobDescription} numberOfLines={3}>
        {item.description}
      </Text>

      <View style={styles.skillsContainer}>
        {item.skills.slice(0, 3).map((skill, index) => (
          <View key={index} style={styles.skillTag}>
            <Text style={styles.skillText}>{skill}</Text>
          </View>
        ))}
        {item.skills.length > 3 && (
          <Text style={styles.moreSkills}>+{item.skills.length - 3} more</Text>
        )}
      </View>

      <View style={styles.jobFooter}>
        <View style={styles.jobStats}>
          <Text style={styles.jobProposals}>📝 {item.proposals} proposals</Text>
          <Text style={styles.jobRating}>⭐ {item.clientRating}</Text>
        </View>
        <Text style={styles.jobTime}>{item.postedTime}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={sortedJobs}
        renderItem={renderJobCard}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.jobsList}
        showsVerticalScrollIndicator={true}
        ListHeaderComponent={
          <View>
            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.title}>💼 Available Jobs</Text>
              <Text style={styles.subtitle}>{sortedJobs.length} jobs found</Text>
            </View>

            {/* Search Bar */}
            <View style={styles.searchContainer}>
              <TextInput
                style={styles.searchInput}
                placeholder="🔍 Search jobs, skills, companies..."
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholderTextColor="#7f8c8d"
              />
            </View>

            {/* Filters */}
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              style={styles.filtersContainer}
              contentContainerStyle={styles.filtersContent}
            >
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
            </ScrollView>

            {/* Sort Options */}
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              style={styles.sortContainer}
              contentContainerStyle={styles.sortContent}
            >
              {sortOptions.map((option) => (
                <TouchableOpacity
                  key={option.key}
                  style={[
                    styles.sortButton,
                    sortBy === option.key && styles.activeSortButton
                  ]}
                  onPress={() => setSortBy(option.key)}
                >
                  <Text style={[
                    styles.sortText,
                    sortBy === option.key && styles.activeSortText
                  ]}>
                    {option.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>😔 No jobs found</Text>
            <Text style={styles.emptySubtext}>Try adjusting your search or filters</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#7f8c8d',
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  searchInput: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#e1e8ed',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  filtersContainer: {
    marginBottom: 10,
  },
  filtersContent: {
    paddingHorizontal: 20,
    paddingRight: 40,
  },
  filterButton: {
    backgroundColor: 'white',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#e1e8ed',
  },
  activeFilterButton: {
    backgroundColor: '#3498db',
    borderColor: '#3498db',
  },
  filterText: {
    fontSize: 14,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  activeFilterText: {
    color: 'white',
    fontWeight: '600',
  },
  sortContainer: {
    marginBottom: 15,
  },
  sortContent: {
    paddingHorizontal: 20,
    paddingRight: 40,
  },
  sortButton: {
    backgroundColor: 'white',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#e1e8ed',
  },
  activeSortButton: {
    backgroundColor: '#27ae60',
    borderColor: '#27ae60',
  },
  sortText: {
    fontSize: 12,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  activeSortText: {
    color: 'white',
    fontWeight: '600',
  },
  jobsList: {
    paddingBottom: 100,
    flexGrow: 1,
  },
  jobCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 15,
    marginHorizontal: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#f1f3f4',
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  jobTitleContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  jobTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2c3e50',
    flex: 1,
    marginRight: 8,
  },
  verifiedBadge: {
    fontSize: 16,
  },
  jobBudget: {
    fontSize: 16,
    fontWeight: '700',
    color: '#27ae60',
  },
  jobMeta: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12,
    gap: 15,
  },
  jobCompany: {
    fontSize: 14,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  jobLocation: {
    fontSize: 14,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  jobDuration: {
    fontSize: 14,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  jobDescription: {
    fontSize: 15,
    color: '#34495e',
    lineHeight: 22,
    marginBottom: 15,
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15,
    alignItems: 'center',
  },
  skillTag: {
    backgroundColor: '#ecf0f1',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    marginRight: 8,
    marginBottom: 5,
  },
  skillText: {
    fontSize: 12,
    color: '#2c3e50',
    fontWeight: '500',
  },
  moreSkills: {
    fontSize: 12,
    color: '#7f8c8d',
    fontStyle: 'italic',
  },
  jobFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  jobStats: {
    flexDirection: 'row',
    gap: 15,
  },
  jobProposals: {
    fontSize: 13,
    color: '#e67e22',
    fontWeight: '500',
  },
  jobRating: {
    fontSize: 13,
    color: '#f39c12',
    fontWeight: '500',
  },
  jobTime: {
    fontSize: 13,
    color: '#95a5a6',
    fontWeight: '500',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
  },
  loadingText: {
    fontSize: 18,
    color: '#7f8c8d',
    fontWeight: '500',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#e74c3c',
    textAlign: 'center',
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: '#3498db',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  retryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 18,
    color: '#7f8c8d',
    fontWeight: '600',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#95a5a6',
  },
});
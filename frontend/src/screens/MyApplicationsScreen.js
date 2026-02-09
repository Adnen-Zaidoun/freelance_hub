import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useApp } from '../context/AppContext';

export default function MyApplicationsScreen({ navigation }) {
  const { applications } = useApp();
  const [selectedFilter, setSelectedFilter] = useState('All');
  
  const mockApplications = [
    {
      id: 1,
      jobTitle: "React Native E-commerce App",
      company: "TechStart Inc.",
      appliedDate: "2 days ago",
      status: "Under Review",
      statusColor: "#f39c12",
      budget: "$800 - $1500",
      proposedBudget: "$1200",
      message: "I'm excited about this project and have 5+ years of React Native experience...",
      timeline: "4-6 weeks",
      clientRating: 4.8,
      verified: true,
      lastUpdate: "Client viewed your proposal"
    },
    {
      id: 2,
      jobTitle: "UI/UX Design for SaaS Platform",
      company: "CloudSoft Solutions",
      appliedDate: "5 days ago",
      status: "Accepted",
      statusColor: "#27ae60",
      budget: "$600 - $1200",
      proposedBudget: "$900",
      message: "I specialize in SaaS design and have worked on similar projects...",
      timeline: "3-4 weeks",
      clientRating: 4.9,
      verified: true,
      lastUpdate: "Project started - check messages"
    }
  ];

  const allApplications = [...applications, ...mockApplications];
  const filters = ['All', 'Under Review', 'Accepted', 'Rejected', 'Interview Scheduled'];
  
  const filteredApplications = selectedFilter === 'All' 
    ? allApplications 
    : allApplications.filter(app => app.status === selectedFilter);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Under Review': return '🔍';
      case 'Accepted': return '✅';
      case 'Rejected': return '❌';
      case 'Interview Scheduled': return '📅';
      default: return '📝';
    }
  };

  const handleViewDetails = (application) => {
    Alert.alert(
      'Application Details',
      `Job: ${application.jobTitle}\nStatus: ${application.status}\nProposed Budget: ${application.proposedBudget}`,
      [
        { text: 'Close' },
        { text: 'View Job', onPress: () => navigation.navigate('JobDetails', { job: application }) }
      ]
    );
  };

  const renderApplicationCard = (application) => (
    <TouchableOpacity 
      key={application.id}
      style={styles.applicationCard}
      onPress={() => handleViewDetails(application)}
    >
      <View style={styles.cardHeader}>
        <Text style={styles.jobTitle}>{application.jobTitle}</Text>
        <View style={[styles.statusBadge, { backgroundColor: application.statusColor }]}>
          <Text style={styles.statusText}>
            {getStatusIcon(application.status)} {application.status}
          </Text>
        </View>
      </View>

      <Text style={styles.companyName}>{application.company}</Text>
      <Text style={styles.budgetInfo}>Budget: {application.budget}</Text>
      <Text style={styles.proposedBudget}>Your Bid: {application.proposedBudget}</Text>
      <Text style={styles.appliedDate}>Applied {application.appliedDate}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Applications</Text>
      
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
        {filters.map(filter => (
          <TouchableOpacity
            key={filter}
            style={[styles.filterButton, selectedFilter === filter && styles.activeFilter]}
            onPress={() => setSelectedFilter(filter)}
          >
            <Text style={[styles.filterText, selectedFilter === filter && styles.activeFilterText]}>
              {filter}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={styles.applicationsList}>
        {filteredApplications.map(renderApplicationCard)}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  filterContainer: {
    marginBottom: 16,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginRight: 8,
    backgroundColor: '#fff',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  activeFilter: {
    backgroundColor: '#007bff',
    borderColor: '#007bff',
  },
  filterText: {
    color: '#666',
  },
  activeFilterText: {
    color: '#fff',
  },
  applicationsList: {
    flex: 1,
  },
  applicationCard: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  jobTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  companyName: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  budgetInfo: {
    fontSize: 14,
    color: '#333',
    marginBottom: 2,
  },
  proposedBudget: {
    fontSize: 14,
    color: '#007bff',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  appliedDate: {
    fontSize: 12,
    color: '#999',
  },
});

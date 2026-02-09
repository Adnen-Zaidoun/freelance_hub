import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import ScrollableScreen from '../components/ScrollableScreen';

export default function ProjectDetailsScreen({ navigation, route }) {
  const { project } = route.params;

  // Extended project details
  const projectDetails = {
    ...project,
    createdBy: "Sarah Johnson",
    creatorRole: "Senior Full-Stack Developer",
    creatorRating: "⭐⭐⭐⭐⭐ (4.9/5)",
    creatorImage: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face&q=80",
    mainReason: project.id === 1 ? 
      "The client needed a modern e-commerce solution to compete with major retailers. They wanted to provide seamless shopping experience across mobile devices with secure payment processing." :
      project.id === 2 ?
      "StartupCo wanted to automate customer support and provide 24/7 assistance. The AI chatbot needed to handle complex queries and integrate with their existing CRM system." :
      "FoodChain Ltd required a comprehensive system to manage multiple restaurant locations, track inventory, process orders, and analyze sales data in real-time.",
    duration: project.id === 1 ? "6 weeks" : project.id === 2 ? "4 weeks" : "8 weeks",
    teamSize: project.id === 1 ? "3 developers" : project.id === 2 ? "2 developers" : "4 developers",
    challenges: project.id === 1 ? 
      ["Payment gateway integration", "Real-time inventory sync", "Push notifications"] :
      project.id === 2 ?
      ["Natural language processing", "API rate limiting", "Context awareness"] :
      ["Multi-location data sync", "Real-time order tracking", "Analytics dashboard"],
    results: project.id === 1 ?
      ["40% increase in mobile sales", "99.9% uptime", "4.8★ app store rating"] :
      project.id === 2 ?
      ["70% reduction in support tickets", "24/7 availability", "95% query accuracy"] :
      ["30% faster order processing", "Real-time inventory tracking", "25% cost reduction"],
    gallery: [
      project.image.replace('w=300&h=200', 'w=800&h=600&q=90'),
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop&q=90",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop&q=90"
    ]
  };

  return (
    <ScrollableScreen>
      {/* Header Image */}
      <Image source={{ uri: project.image }} style={styles.headerImage} />
      
      {/* Project Info */}
      <View style={styles.content}>
        <Text style={styles.title}>{project.title}</Text>
        <Text style={styles.client}>👤 Client: {project.client}</Text>
        <Text style={styles.budget}>💰 Budget: {project.budget}</Text>
        <Text style={styles.rating}>⭐ Rating: {project.rating}</Text>

        {/* Creator Info */}
        <View style={styles.creatorSection}>
          <Text style={styles.sectionTitle}>👨‍💻 Created By</Text>
          <View style={styles.creatorCard}>
            <Image source={{ uri: projectDetails.creatorImage }} style={styles.creatorImage} />
            <View style={styles.creatorInfo}>
              <Text style={styles.creatorName}>{projectDetails.createdBy}</Text>
              <Text style={styles.creatorRole}>{projectDetails.creatorRole}</Text>
              <Text style={styles.creatorRating}>{projectDetails.creatorRating}</Text>
            </View>
          </View>
        </View>

        {/* Main Reason */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🎯 Project Purpose</Text>
          <Text style={styles.description}>{projectDetails.mainReason}</Text>
        </View>

        {/* Project Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📊 Project Details</Text>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>⏱️ Duration:</Text>
            <Text style={styles.detailValue}>{projectDetails.duration}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>👥 Team Size:</Text>
            <Text style={styles.detailValue}>{projectDetails.teamSize}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>🛠️ Technologies:</Text>
            <Text style={styles.detailValue}>{project.tech}</Text>
          </View>
        </View>

        {/* Challenges */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⚡ Key Challenges</Text>
          {projectDetails.challenges.map((challenge, index) => (
            <Text key={index} style={styles.listItem}>• {challenge}</Text>
          ))}
        </View>

        {/* Results */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🏆 Results Achieved</Text>
          {projectDetails.results.map((result, index) => (
            <Text key={index} style={styles.listItem}>✅ {result}</Text>
          ))}
        </View>

        {/* Gallery */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📸 Project Gallery</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.galleryContainer}
          >
            {projectDetails.gallery.map((image, index) => (
              <TouchableOpacity 
                key={index} 
                onPress={() => {
                  // You can add image viewer here later
                }}
              >
                <Image 
                  source={{ uri: image }} 
                  style={styles.galleryImage}
                  resizeMode="cover"
                />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.contactButton}>
            <Text style={styles.buttonText}>💬 Contact Creator</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.similarButton}>
            <Text style={styles.buttonText}>🔍 Similar Projects</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollableScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa'
  },
  headerImage: {
    width: '100%',
    height: 220
  },
  content: {
    padding: 20
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#2c3e50'
  },
  client: {
    fontSize: 16,
    color: '#7f8c8d',
    marginBottom: 5
  },
  budget: {
    fontSize: 18,
    color: '#27ae60',
    fontWeight: 'bold',
    marginBottom: 5
  },
  rating: {
    fontSize: 16,
    marginBottom: 20
  },
  creatorSection: {
    marginBottom: 25
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#2c3e50'
  },
  creatorCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  creatorImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15
  },
  creatorInfo: {
    flex: 1
  },
  creatorName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50'
  },
  creatorRole: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 3
  },
  creatorRating: {
    fontSize: 14,
    color: '#f39c12'
  },
  section: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#34495e'
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10
  },
  detailLabel: {
    fontSize: 16,
    color: '#7f8c8d',
    flex: 1
  },
  detailValue: {
    fontSize: 16,
    color: '#2c3e50',
    fontWeight: '600',
    flex: 1,
    textAlign: 'right'
  },
  listItem: {
    fontSize: 16,
    color: '#34495e',
    marginBottom: 8,
    lineHeight: 22
  },
  galleryContainer: {
    paddingRight: 20
  },
  galleryImage: {
    width: 160,
    height: 120,
    borderRadius: 12,
    marginRight: 12
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
    marginBottom: 30
  },
  contactButton: {
    flex: 1,
    backgroundColor: '#3498db',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center'
  },
  similarButton: {
    flex: 1,
    backgroundColor: '#e74c3c',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center'
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  }
});







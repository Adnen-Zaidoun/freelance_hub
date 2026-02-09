import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, Alert, TouchableOpacity, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import FadeInView from '../components/FadeInView';
import AnimatedButton from '../components/AnimatedButton';
import ScrollableScreen from '../components/ScrollableScreen';
import { useApp } from '../context/AppContext';

export default function ProfileScreen({ navigation, route }) {
  const { user } = useApp();
  const userData = user || route?.params?.userData || {};
  const [isEditing, setIsEditing] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  
  // Profile state
  const [name, setName] = useState(userData.name || '');
  const [email, setEmail] = useState(userData.email || '');
  const [title, setTitle] = useState('Full Stack Developer');
  const [bio, setBio] = useState('Passionate developer with 5+ years of experience in React Native and web development.');
  const [hourlyRate, setHourlyRate] = useState('$50');
  const [location, setLocation] = useState('Remote');
  const [skills, setSkills] = useState('React Native, JavaScript, Node.js, MongoDB');
  const [experience, setExperience] = useState('5 years');

  useEffect(() => {
    // Keep profile fields in sync with the logged-in user
    setName(user?.name || '');
    setEmail(user?.email || '');
  }, [user]);

  const handleSaveProfile = () => {
    Alert.alert(
      'Profile Updated! ✅',
      'Your profile has been successfully updated.',
      [{ text: 'OK' }]
    );
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
  };

  const handleImagePicker = () => {
    Alert.alert(
      'Select Profile Photo',
      'Choose how you want to add your photo',
      [
        { text: 'Camera', onPress: openCamera },
        { text: 'Gallery', onPress: openGallery },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  const openCamera = async () => {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    
    if (permissionResult.granted === false) {
      Alert.alert('Permission Required', 'Camera permission is required to take photos.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setProfileImage(result.assets[0].uri);
    }
  };

  const openGallery = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (permissionResult.granted === false) {
      Alert.alert('Permission Required', 'Gallery permission is required to select photos.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setProfileImage(result.assets[0].uri);
    }
  };

  return (
    <ScrollableScreen>
      <FadeInView>
        <Text style={styles.title}>👤 My Profile</Text>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          {/* Profile Header */}
          <View style={styles.profileHeader}>
            <TouchableOpacity 
              style={styles.avatarContainer}
              onPress={isEditing ? handleImagePicker : null}
            >
              {profileImage ? (
                <Image source={{ uri: profileImage }} style={styles.avatarImage} />
              ) : (
                <Text style={styles.avatar}>👨‍💻</Text>
              )}
              {isEditing && (
                <View style={styles.cameraIcon}>
                  <Text style={styles.cameraText}>📷</Text>
                </View>
              )}
            </TouchableOpacity>
            
            <View style={styles.headerInfo}>
              {isEditing ? (
                <TextInput
                  style={styles.nameInput}
                  value={name}
                  onChangeText={setName}
                  placeholder="Your Name"
                />
              ) : (
                <Text style={styles.name}>{name}</Text>
              )}
              
              {isEditing ? (
                <TextInput
                  style={styles.titleInput}
                  value={title}
                  onChangeText={setTitle}
                  placeholder="Your Title"
                />
              ) : (
                <Text style={styles.jobTitle}>{title}</Text>
              )}
            </View>

            <TouchableOpacity
              style={styles.editButton}
              onPress={() => setIsEditing(!isEditing)}
            >
              <Text style={styles.editButtonText}>
                {isEditing ? '❌' : '✏️'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Contact Information */}
          <View style={styles.profileSection}>
            <Text style={styles.sectionTitle}>📧 Contact Information</Text>
            
            <View style={styles.infoRow}>
              <Text style={styles.label}>Email:</Text>
              {isEditing ? (
                <TextInput
                  style={styles.infoInput}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="Email"
                />
              ) : (
                <Text style={styles.value}>{email}</Text>
              )}
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.label}>Location:</Text>
              {isEditing ? (
                <TextInput
                  style={styles.infoInput}
                  value={location}
                  onChangeText={setLocation}
                  placeholder="Location"
                />
              ) : (
                <Text style={styles.value}>{location}</Text>
              )}
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.label}>Hourly Rate:</Text>
              {isEditing ? (
                <TextInput
                  style={styles.infoInput}
                  value={hourlyRate}
                  onChangeText={setHourlyRate}
                  placeholder="Hourly Rate"
                />
              ) : (
                <Text style={styles.value}>{hourlyRate}/hour</Text>
              )}
            </View>
          </View>

          {/* Bio Section */}
          <View style={styles.profileSection}>
            <Text style={styles.sectionTitle}>📝 About Me</Text>
            {isEditing ? (
              <TextInput
                style={styles.bioInput}
                value={bio}
                onChangeText={setBio}
                placeholder="Tell us about yourself..."
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            ) : (
              <Text style={styles.bio}>{bio}</Text>
            )}
          </View>

          {/* Skills Section */}
          <View style={styles.profileSection}>
            <Text style={styles.sectionTitle}>🛠️ Skills</Text>
            {isEditing ? (
              <TextInput
                style={styles.skillsInput}
                value={skills}
                onChangeText={setSkills}
                placeholder="Skills (comma separated)"
              />
            ) : (
              <View style={styles.skillsContainer}>
                {skills.split(',').map((skill, index) => (
                  <View key={index} style={styles.skillTag}>
                    <Text style={styles.skillText}>{skill.trim()}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>

          {/* Experience Section */}
          <View style={styles.profileSection}>
            <Text style={styles.sectionTitle}>💼 Experience</Text>
            <View style={styles.infoRow}>
              <Text style={styles.label}>Years of Experience:</Text>
              {isEditing ? (
                <TextInput
                  style={styles.infoInput}
                  value={experience}
                  onChangeText={setExperience}
                  placeholder="Experience"
                />
              ) : (
                <Text style={styles.value}>{experience}</Text>
              )}
            </View>
          </View>

          {/* Portfolio Section */}
          <View style={styles.profileSection}>
            <Text style={styles.sectionTitle}>🎨 Portfolio</Text>
            <View style={styles.portfolioItem}>
              <Text style={styles.portfolioTitle}>E-commerce Mobile App</Text>
              <Text style={styles.portfolioDescription}>React Native app with payment integration</Text>
            </View>
            <View style={styles.portfolioItem}>
              <Text style={styles.portfolioTitle}>Restaurant Website</Text>
              <Text style={styles.portfolioDescription}>Modern responsive website with online ordering</Text>
            </View>
            
            <AnimatedButton style={styles.addPortfolioButton}>
              <Text style={styles.addPortfolioText}>+ Add Portfolio Item</Text>
            </AnimatedButton>
          </View>

          {/* Action Buttons */}
          {isEditing && (
            <View style={styles.actionButtons}>
              <AnimatedButton
                style={styles.saveButton}
                onPress={handleSaveProfile}
              >
                <Text style={styles.saveButtonText}>💾 Save Changes</Text>
              </AnimatedButton>
              
              <AnimatedButton
                style={styles.cancelButton}
                onPress={handleCancelEdit}
              >
                <Text style={styles.cancelButtonText}>❌ Cancel</Text>
              </AnimatedButton>
            </View>
          )}
        </ScrollView>
      </FadeInView>
    </ScrollableScreen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa'
  },
  scrollContainer: {
    padding: 20
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 20
  },
  profileHeader: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  avatarContainer: {
    marginRight: 16,
    position: 'relative'
  },
  avatar: {
    fontSize: 48,
    width: 80,
    height: 80,
    textAlign: 'center',
    lineHeight: 80,
    backgroundColor: '#f1f3f4',
    borderRadius: 40
  },
  avatarImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#f1f3f4',
  },
  cameraIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#667eea',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'white',
  },
  cameraText: {
    fontSize: 12,
    color: 'white',
  },
  headerInfo: {
    flex: 1
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2c3e50',
    marginBottom: 4
  },
  nameInput: {
    fontSize: 24,
    fontWeight: '700',
    color: '#2c3e50',
    borderBottomWidth: 1,
    borderBottomColor: '#e1e8ed',
    marginBottom: 4
  },
  jobTitle: {
    fontSize: 16,
    color: '#7f8c8d',
    fontWeight: '500'
  },
  titleInput: {
    fontSize: 16,
    color: '#7f8c8d',
    borderBottomWidth: 1,
    borderBottomColor: '#e1e8ed'
  },
  editButton: {
    padding: 8
  },
  editButtonText: {
    fontSize: 20
  },
  profileSection: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 16
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12
  },
  label: {
    fontSize: 14,
    color: '#7f8c8d',
    fontWeight: '500',
    flex: 1
  },
  value: {
    fontSize: 14,
    color: '#2c3e50',
    fontWeight: '600',
    flex: 1,
    textAlign: 'right'
  },
  infoInput: {
    fontSize: 14,
    color: '#2c3e50',
    borderBottomWidth: 1,
    borderBottomColor: '#e1e8ed',
    flex: 1,
    textAlign: 'right',
    padding: 4
  },
  bio: {
    fontSize: 14,
    color: '#34495e',
    lineHeight: 20
  },
  bioInput: {
    fontSize: 14,
    color: '#34495e',
    borderWidth: 1,
    borderColor: '#e1e8ed',
    borderRadius: 8,
    padding: 12,
    height: 100,
    textAlignVertical: 'top'
  },
  skillsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap'
  },
  skillTag: {
    backgroundColor: '#ecf0f1',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8
  },
  skillText: {
    fontSize: 12,
    color: '#2c3e50',
    fontWeight: '500'
  },
  skillsInput: {
    fontSize: 14,
    color: '#2c3e50',
    borderWidth: 1,
    borderColor: '#e1e8ed',
    borderRadius: 8,
    padding: 12
  },
  portfolioItem: {
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8
  },
  portfolioTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 4
  },
  portfolioDescription: {
    fontSize: 12,
    color: '#7f8c8d'
  },
  addPortfolioButton: {
    backgroundColor: '#3498db',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8
  },
  addPortfolioText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600'
  },
  actionButtons: {
    marginTop: 16
  },
  saveButton: {
    backgroundColor: '#27ae60',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700'
  },
  cancelButton: {
    backgroundColor: '#e74c3c',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center'
  },
  cancelButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600'
  }
});
















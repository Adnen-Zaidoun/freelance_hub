import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  Switch, 
  Modal, 
  TextInput, 
  Alert,
  Linking,
  Share,
  Platform,
  Appearance
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SettingsScreen({ navigation }) {
  // State for toggles
  const [notifications, setNotifications] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [autoApply, setAutoApply] = useState(false);

  // State for modals
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showBankModal, setShowBankModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);

  // Load settings on component mount
  useEffect(() => {
    loadSettings();
    initializeSettings();
  }, []);

  // Load saved settings
  const loadSettings = async () => {
    try {
      const savedNotifications = await AsyncStorage.getItem('notifications');
      const savedEmailAlerts = await AsyncStorage.getItem('emailAlerts');
      const savedDarkMode = await AsyncStorage.getItem('darkMode');
      const savedAutoApply = await AsyncStorage.getItem('autoApply');

      if (savedNotifications !== null) setNotifications(JSON.parse(savedNotifications));
      if (savedEmailAlerts !== null) setEmailAlerts(JSON.parse(savedEmailAlerts));
      if (savedDarkMode !== null) setDarkMode(JSON.parse(savedDarkMode));
      if (savedAutoApply !== null) setAutoApply(JSON.parse(savedAutoApply));
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  // Initialize settings
  const initializeSettings = async () => {
    // Check system theme preference
    const systemTheme = Appearance.getColorScheme();
    console.log('System theme:', systemTheme);
  };

  // State for forms
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [paymentForm, setPaymentForm] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: ''
  });
  const [bankForm, setBankForm] = useState({
    accountNumber: '',
    routingNumber: '',
    accountHolderName: '',
    bankName: ''
  });
  const [contactForm, setContactForm] = useState({
    subject: '',
    message: ''
  });

  // Save settings to AsyncStorage
  const saveSettings = async (key, value) => {
    try {
      await AsyncStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  };

  // Handle Push Notifications toggle
  const handleNotificationsToggle = async (value) => {
    console.log('Notifications toggle called with value:', value);
    
    // Update state immediately
    setNotifications(value);
    await saveSettings('notifications', value);
    
    if (value) {
      Alert.alert(
        'Notifications Enabled! 🔔',
        'You will now receive push notifications for:\n• New job matches\n• Application updates\n• Messages from clients\n• Payment confirmations'
      );
    } else {
      Alert.alert(
        'Notifications Disabled',
        'Push notifications have been disabled. You can re-enable them anytime in settings.'
      );
    }
  };

  // Handle Email Alerts toggle
  const handleEmailAlertsToggle = async (value) => {
    console.log('Email alerts toggle called with value:', value);
    
    // Update state immediately
    setEmailAlerts(value);
    await saveSettings('emailAlerts', value);
    
    if (value) {
      Alert.alert(
        'Email Alerts Enabled! 📧',
        'You will now receive email notifications for:\n• Daily job recommendations\n• Application status updates\n• New messages from clients\n• Weekly earnings summary\n• Important account updates'
      );
    } else {
      Alert.alert(
        'Email Alerts Disabled',
        'Email notifications have been disabled. You can re-enable them anytime in settings.'
      );
    }
  };

  // Handle Dark Mode toggle
  const handleDarkModeToggle = async (value) => {
    console.log('Dark mode toggle called with value:', value);
    
    // Update state immediately
    setDarkMode(value);
    await saveSettings('darkMode', value);
    
    if (value) {
      Alert.alert(
        'Dark Mode Enabled! 🌙',
        'Dark mode provides:\n• Reduced eye strain in low light\n• Better battery life on OLED screens\n• Modern dark interface\n• Easier nighttime usage'
      );
    } else {
      Alert.alert(
        'Light Mode Enabled! ☀️',
        'Light mode provides:\n• Bright, clean interface\n• Better visibility in daylight\n• Classic app appearance\n• High contrast text'
      );
    }
  };

  // Handle Auto Apply toggle
  const handleAutoApplyToggle = async (value) => {
    console.log('Auto apply toggle called with value:', value);
    
    // Update state immediately
    setAutoApply(value);
    await saveSettings('autoApply', value);
    
    if (value) {
      Alert.alert(
        'Auto Apply Enabled! 🤖',
        'Auto Apply will:\n• Automatically apply to jobs matching your skills\n• Use your saved cover letter template\n• Apply within your preferred budget range\n• Respect your availability settings\n• Send you notifications for each application'
      );
    } else {
      Alert.alert(
        'Auto Apply Disabled',
        'Automatic job applications have been disabled. You will now need to manually apply to jobs.'
      );
    }
  };

  // Handle password change
  const handlePasswordChange = () => {
    if (!passwordForm.currentPassword || !passwordForm.newPassword || !passwordForm.confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      Alert.alert('Error', 'New passwords do not match');
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters long');
      return;
    }

    // Simulate API call
    Alert.alert(
      'Success', 
      'Password changed successfully!',
      [{ text: 'OK', onPress: () => {
        setShowPasswordModal(false);
        setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      }}]
    );
  };

  // Handle payment method
  const handlePaymentMethod = () => {
    if (!paymentForm.cardNumber || !paymentForm.expiryDate || !paymentForm.cvv || !paymentForm.cardholderName) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    Alert.alert(
      'Success', 
      'Payment method added successfully!',
      [{ text: 'OK', onPress: () => {
        setShowPaymentModal(false);
        setPaymentForm({ cardNumber: '', expiryDate: '', cvv: '', cardholderName: '' });
      }}]
    );
  };

  // Handle bank details
  const handleBankDetails = () => {
    if (!bankForm.accountNumber || !bankForm.routingNumber || !bankForm.accountHolderName || !bankForm.bankName) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    Alert.alert(
      'Success', 
      'Bank details updated successfully!',
      [{ text: 'OK', onPress: () => {
        setShowBankModal(false);
        setBankForm({ accountNumber: '', routingNumber: '', accountHolderName: '', bankName: '' });
      }}]
    );
  };

  // Handle contact us
  const handleContactUs = () => {
    if (!contactForm.subject || !contactForm.message) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    Alert.alert(
      'Message Sent', 
      'Thank you for contacting us! We will get back to you within 24 hours.',
      [{ text: 'OK', onPress: () => {
        setShowContactModal(false);
        setContactForm({ subject: '', message: '' });
      }}]
    );
  };

  // Handle help center
  const handleHelpCenter = () => {
    console.log('Help Center clicked');
    Alert.alert(
      '❓ Help Center',
      'How can we help you today?',
      [
        { 
          text: 'FAQ', 
          onPress: () => Alert.alert(
            'Frequently Asked Questions',
            '1. How do I apply for jobs?\n   → Browse jobs and tap "Apply Now"\n\n2. How do I get paid?\n   → Payments are processed weekly via your bank account\n\n3. How do I update my profile?\n   → Go to Profile tab and tap "Edit Profile"\n\n4. How do I contact clients?\n   → Use the messaging feature in each job\n\n5. How do I withdraw earnings?\n   → Go to Earnings tab and tap "Withdraw"\n\nNeed more help? Contact our support team!'
          ) 
        },
        { 
          text: 'Live Chat', 
          onPress: () => Alert.alert(
            'Live Chat Support',
            'Connect with our support team for real-time help!\n\nAvailable: Monday-Friday, 9 AM - 6 PM\n\nFor urgent issues, please use the Contact Us form.',
            [
              { text: 'Start Chat', onPress: () => Alert.alert('Chat Started', 'Connecting you to support...') },
              { text: 'Contact Form', onPress: () => setShowContactModal(true) },
              { text: 'Close' }
            ]
          ) 
        },
        { 
          text: 'Video Tutorials', 
          onPress: () => Alert.alert(
            'Video Tutorials',
            'Learn how to use the app with our step-by-step video guides:\n\n• Getting Started Guide\n• How to Apply for Jobs\n• Profile Optimization Tips\n• Earnings & Payments\n• Communication Best Practices',
            [
              { text: 'Watch Now', onPress: () => Alert.alert('Opening Videos', 'Video tutorials are loading...') },
              { text: 'Close' }
            ]
          ) 
        },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  // Handle terms of service
  const handleTermsOfService = () => {
    console.log('Terms of Service clicked');
    Alert.alert(
      '📋 Terms of Service',
      'Our Terms of Service outline the rules and regulations for using our freelance marketplace platform.\n\nKey points:\n• User responsibilities and conduct\n• Payment terms and conditions\n• Dispute resolution process\n• Account termination policies\n• Intellectual property rights',
      [
        { 
          text: 'View Full Terms', 
          onPress: () => Alert.alert(
            'Opening Terms',
            'This would normally open the complete Terms of Service document in your browser.',
            [
              { text: 'Open Browser', onPress: () => Linking.openURL('https://freelancemarketplace.com/terms') },
              { text: 'Close' }
            ]
          )
        },
        { 
          text: 'Key Highlights', 
          onPress: () => Alert.alert(
            'Terms Highlights',
            '• You must be 18+ to use our platform\n• All work must be original and legal\n• Payments are processed securely\n• We protect your personal data\n• Disputes are resolved fairly\n• Account suspension for violations\n• Regular terms updates via email'
          )
        },
        { text: 'Close' }
      ]
    );
  };

  // Handle privacy policy
  const handlePrivacyPolicy = () => {
    console.log('Privacy Policy clicked');
    Alert.alert(
      '🔐 Privacy Policy',
      'We take your privacy seriously and are committed to protecting your personal information.\n\nWhat we collect:\n• Profile and contact information\n• Work history and skills\n• Payment and banking details\n• Communication records\n• Usage analytics',
      [
        { 
          text: 'View Full Policy', 
          onPress: () => Alert.alert(
            'Opening Privacy Policy',
            'This would normally open the complete Privacy Policy document in your browser.',
            [
              { text: 'Open Browser', onPress: () => Linking.openURL('https://freelancemarketplace.com/privacy') },
              { text: 'Close' }
            ]
          )
        },
        { 
          text: 'Data Rights', 
          onPress: () => Alert.alert(
            'Your Data Rights',
            'You have the right to:\n• Access your personal data\n• Correct inaccurate information\n• Delete your account and data\n• Export your data\n• Opt-out of marketing emails\n• Control cookie preferences\n\nContact us to exercise these rights.'
          )
        },
        { 
          text: 'Security Info', 
          onPress: () => Alert.alert(
            'Data Security',
            'How we protect your data:\n• SSL encryption for all transfers\n• Secure cloud storage\n• Regular security audits\n• Limited employee access\n• Two-factor authentication\n• Automatic logout protection'
          )
        },
        { text: 'Close' }
      ]
    );
  };

  // Handle rate app
  const handleRateApp = () => {
    console.log('Rate App clicked');
    Alert.alert(
      '⭐ Rate Our App',
      'Your feedback helps us improve! How would you rate your experience with our freelance marketplace app?',
      [
        { 
          text: '⭐⭐⭐⭐⭐ Excellent!', 
          onPress: () => Alert.alert(
            'Thank You! 🎉',
            'Thanks for the 5-star rating! Your support means everything to us.\n\nWould you like to leave a review on the app store?',
            [
              { text: 'Write Review', onPress: () => Alert.alert('Opening App Store', 'Redirecting to app store for review...') },
              { text: 'Share App', onPress: () => Alert.alert('Sharing', 'Opening share options...') },
              { text: 'Close' }
            ]
          )
        },
        { 
          text: '⭐⭐⭐⭐ Good', 
          onPress: () => Alert.alert(
            'Thanks for Rating! 👍',
            'We appreciate your 4-star rating! Is there anything we can improve?',
            [
              { text: 'Send Feedback', onPress: () => setShowContactModal(true) },
              { text: 'Close' }
            ]
          )
        },
        { 
          text: '⭐⭐⭐ Average', 
          onPress: () => Alert.alert(
            'Help Us Improve 🔧',
            'Thanks for the feedback! We\'d love to know how we can make the app better for you.',
            [
              { text: 'Send Suggestions', onPress: () => setShowContactModal(true) },
              { text: 'Close' }
            ]
          )
        },
        { 
          text: 'Send Feedback', 
          onPress: () => setShowContactModal(true) 
        },
        { text: 'Maybe Later', style: 'cancel' }
      ]
    );
  };

  // Handle delete account
  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'Are you sure you want to permanently delete your account? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => {
            Alert.alert('Account Deleted', 'Your account has been permanently deleted.');
            navigation.navigate('Auth');
          }
        }
      ]
    );
  };

  const settingSections = [
    {
      title: 'Account Settings',
      items: [
        { icon: '👤', title: 'Edit Profile', subtitle: 'Update your personal information', action: () => navigation.navigate('Profile') },
        { icon: '🔒', title: 'Change Password', subtitle: 'Update your account password', action: () => setShowPasswordModal(true) },
        { icon: '💳', title: 'Payment Methods', subtitle: 'Manage your payment options', action: () => setShowPaymentModal(true) },
        { icon: '🏦', title: 'Bank Details', subtitle: 'Update withdrawal information', action: () => setShowBankModal(true) },
      ]
    },
    {
      title: 'Preferences',
      items: [
        { 
          icon: '🔔', 
          title: 'Push Notifications', 
          subtitle: 'Receive job alerts and updates',
          toggle: true,
          value: notifications,
          onToggle: handleNotificationsToggle
        },
        { 
          icon: '📧', 
          title: 'Email Alerts', 
          subtitle: 'Get notifications via email',
          toggle: true,
          value: emailAlerts,
          onToggle: handleEmailAlertsToggle
        },
        { 
          icon: '🌙', 
          title: 'Dark Mode', 
          subtitle: 'Switch to dark theme',
          toggle: true,
          value: darkMode,
          onToggle: handleDarkModeToggle
        },
        { 
          icon: '🤖', 
          title: 'Auto Apply', 
          subtitle: 'Automatically apply to matching jobs',
          toggle: true,
          value: autoApply,
          onToggle: handleAutoApplyToggle
        },
      ]
    },
    {
      title: 'Support & Legal',
      items: [
        { icon: '❓', title: 'Help Center', subtitle: 'Get help and support', action: handleHelpCenter },
        { icon: '📞', title: 'Contact Us', subtitle: 'Reach out to our team', action: () => { console.log('Contact Us clicked'); setShowContactModal(true); } },
        { icon: '📋', title: 'Terms of Service', subtitle: 'Read our terms and conditions', action: handleTermsOfService },
        { icon: '🔐', title: 'Privacy Policy', subtitle: 'Learn about data protection', action: handlePrivacyPolicy },
        { icon: '⭐', title: 'Rate App', subtitle: 'Share your feedback', action: handleRateApp },
      ]
    }
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>⚙️ Settings</Text>
        <Text style={styles.subtitle}>Customize your app experience</Text>
      </View>

      {settingSections.map((section, sectionIndex) => (
        <View key={sectionIndex} style={styles.section}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          
          {section.items.map((item, itemIndex) => (
            item.toggle ? (
              <View key={itemIndex} style={styles.settingItem}>
                <View style={styles.settingIcon}>
                  <Text style={styles.iconText}>{item.icon}</Text>
                </View>
                
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>{item.title}</Text>
                  <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
                </View>
                
                <Switch
                  value={item.value}
                  onValueChange={item.onToggle}
                  trackColor={{ false: '#e0e0e0', true: '#3498db' }}
                  thumbColor={item.value ? '#ffffff' : '#f4f3f4'}
                />
              </View>
            ) : (
              <TouchableOpacity 
                key={itemIndex}
                style={styles.settingItem}
                onPress={item.action}
              >
                <View style={styles.settingIcon}>
                  <Text style={styles.iconText}>{item.icon}</Text>
                </View>
                
                <View style={styles.settingContent}>
                  <Text style={styles.settingTitle}>{item.title}</Text>
                  <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
                </View>
                
                <Text style={styles.arrow}>›</Text>
              </TouchableOpacity>
            )
          ))}
        </View>
      ))}

      <View style={styles.dangerZone}>
        <Text style={styles.sectionTitle}>Danger Zone</Text>
        
        <TouchableOpacity style={styles.dangerItem} onPress={handleDeleteAccount}>
          <View style={styles.settingIcon}>
            <Text style={styles.iconText}>🗑️</Text>
          </View>
          <View style={styles.settingContent}>
            <Text style={[styles.settingTitle, styles.dangerText]}>Delete Account</Text>
            <Text style={styles.settingSubtitle}>Permanently delete your account</Text>
          </View>
          <Text style={[styles.arrow, styles.dangerText]}>›</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.logoutButton} onPress={() => navigation.navigate('Auth')}>
          <Text style={styles.logoutButtonText}>🚪 Sign Out</Text>
        </TouchableOpacity>
        
        <Text style={styles.version}>Version 1.0.0</Text>
      </View>

      {/* Password Change Modal */}
      <Modal visible={showPasswordModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>🔒 Change Password</Text>
            
            <TextInput
              style={styles.input}
              placeholder="Current Password"
              secureTextEntry
              value={passwordForm.currentPassword}
              onChangeText={(text) => setPasswordForm({...passwordForm, currentPassword: text})}
            />
            
            <TextInput
              style={styles.input}
              placeholder="New Password"
              secureTextEntry
              value={passwordForm.newPassword}
              onChangeText={(text) => setPasswordForm({...passwordForm, newPassword: text})}
            />
            
            <TextInput
              style={styles.input}
              placeholder="Confirm New Password"
              secureTextEntry
              value={passwordForm.confirmPassword}
              onChangeText={(text) => setPasswordForm({...passwordForm, confirmPassword: text})}
            />
            
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setShowPasswordModal(false)}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={handlePasswordChange}>
                <Text style={styles.saveButtonText}>Change Password</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Payment Method Modal */}
      <Modal visible={showPaymentModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>💳 Add Payment Method</Text>
            
            <TextInput
              style={styles.input}
              placeholder="Card Number"
              keyboardType="numeric"
              value={paymentForm.cardNumber}
              onChangeText={(text) => setPaymentForm({...paymentForm, cardNumber: text})}
            />
            
            <View style={styles.row}>
              <TextInput
                style={[styles.input, styles.halfInput]}
                placeholder="MM/YY"
                value={paymentForm.expiryDate}
                onChangeText={(text) => setPaymentForm({...paymentForm, expiryDate: text})}
              />
              <TextInput
                style={[styles.input, styles.halfInput]}
                placeholder="CVV"
                keyboardType="numeric"
                value={paymentForm.cvv}
                onChangeText={(text) => setPaymentForm({...paymentForm, cvv: text})}
              />
            </View>
            
            <TextInput
              style={styles.input}
              placeholder="Cardholder Name"
              value={paymentForm.cardholderName}
              onChangeText={(text) => setPaymentForm({...paymentForm, cardholderName: text})}
            />
            
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setShowPaymentModal(false)}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={handlePaymentMethod}>
                <Text style={styles.saveButtonText}>Add Card</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Bank Details Modal */}
      <Modal visible={showBankModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>🏦 Bank Details</Text>
            
            <TextInput
              style={styles.input}
              placeholder="Account Number"
              keyboardType="numeric"
              value={bankForm.accountNumber}
              onChangeText={(text) => setBankForm({...bankForm, accountNumber: text})}
            />
            
            <TextInput
              style={styles.input}
              placeholder="Routing Number"
              keyboardType="numeric"
              value={bankForm.routingNumber}
              onChangeText={(text) => setBankForm({...bankForm, routingNumber: text})}
            />
            
            <TextInput
              style={styles.input}
              placeholder="Account Holder Name"
              value={bankForm.accountHolderName}
              onChangeText={(text) => setBankForm({...bankForm, accountHolderName: text})}
            />
            
            <TextInput
              style={styles.input}
              placeholder="Bank Name"
              value={bankForm.bankName}
              onChangeText={(text) => setBankForm({...bankForm, bankName: text})}
            />
            
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setShowBankModal(false)}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={handleBankDetails}>
                <Text style={styles.saveButtonText}>Save Details</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Contact Us Modal */}
      <Modal visible={showContactModal} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>📞 Contact Us</Text>
            
            <TextInput
              style={styles.input}
              placeholder="Subject"
              value={contactForm.subject}
              onChangeText={(text) => setContactForm({...contactForm, subject: text})}
            />
            
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Your message..."
              multiline
              numberOfLines={4}
              value={contactForm.message}
              onChangeText={(text) => setContactForm({...contactForm, message: text})}
            />
            
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setShowContactModal(false)}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveButton} onPress={handleContactUs}>
                <Text style={styles.saveButtonText}>Send Message</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#34495e',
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
  },
  section: {
    marginBottom: 25,
    paddingHorizontal: 15,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 10,
    marginLeft: 5,
  },
  settingItem: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ecf0f1',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  iconText: {
    fontSize: 18,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 12,
    color: '#7f8c8d',
    lineHeight: 16,
  },
  arrow: {
    fontSize: 20,
    color: '#bdc3c7',
    fontWeight: 'bold',
  },
  dangerZone: {
    marginBottom: 25,
    paddingHorizontal: 15,
  },
  dangerItem: {
    backgroundColor: '#fdf2f2',
    borderRadius: 12,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#fecaca',
  },
  dangerText: {
    color: '#e74c3c',
  },
  footer: {
    padding: 15,
    alignItems: 'center',
    marginBottom: 30,
  },
  logoutButton: {
    backgroundColor: '#e74c3c',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    marginBottom: 20,
    shadowColor: '#e74c3c',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  logoutButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  version: {
    fontSize: 12,
    color: '#95a5a6',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    width: '90%',
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#2c3e50',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    fontSize: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  halfInput: {
    width: '48%',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  cancelButton: {
    backgroundColor: '#95a5a6',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    flex: 1,
    marginRight: 10,
  },
  cancelButtonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  saveButton: {
    backgroundColor: '#3498db',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    flex: 1,
    marginLeft: 10,
  },
  saveButtonText: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
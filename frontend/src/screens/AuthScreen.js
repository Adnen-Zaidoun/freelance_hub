import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity, ActivityIndicator } from 'react-native';
import FadeInView from '../components/FadeInView';
import Button from '../components/Button';
import Input from '../components/Input';
import GradientBackground from '../components/GradientBackground';
import ScrollableScreen from '../components/ScrollableScreen';
import { useApp } from '../context/AppContext';
import ApiService from '../services/api';

export default function AuthScreen({ navigation }) {
  const { setUser, register, login } = useApp();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [userType, setUserType] = useState('freelancer');
  const [errors, setErrors] = useState({});
  const [authLoading, setAuthLoading] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState(null); // null, 'checking', 'connected', 'failed'
  const [apiUrl, setApiUrl] = useState('');

  // Test connection on mount
  useEffect(() => {
    const testConnection = async () => {
      const url = ApiService.getBaseUrl ? ApiService.getBaseUrl() : '';
      setApiUrl(url);
      setConnectionStatus('checking');
      
      try {
        const result = await ApiService.testConnection();
        if (result.success) {
          setConnectionStatus('connected');
        } else {
          setConnectionStatus('failed');
        }
      } catch (error) {
        setConnectionStatus('failed');
      }
    };
    
    testConnection();
  }, []);

  const validateForm = () => {
    const newErrors = {};
    
    // Proper email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }
    
    // Password validation
    if (!password.trim()) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    // Name validation for registration
    if (!isLogin && !name.trim()) {
      newErrors.name = 'Name is required';
    } else if (!isLogin && name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAuth = async () => {
    if (!validateForm()) return;

    // Additional email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      Alert.alert('Invalid Email', 'Please enter a valid email address like: user@example.com');
      return;
    }

    // Build payload for API
    // Include both role and userType to be compatible with different backends
    const normalizedRole = userType.toLowerCase().trim();
    const payload = {
      name: isLogin ? (name.trim() || email.split('@')[0]) : name.trim(),
      email: email.trim().toLowerCase(),
      password,
      role: normalizedRole, // must be 'client' or 'freelancer'
      userType: normalizedRole,
    };

    try {
      setAuthLoading(true);
      if (isLogin) {
        const response = await login({ email: payload.email, password: payload.password });
        // response handling done inside context; user stored
      } else {
        const response = await register(payload);
        // response handling done inside context; user stored
      }

      // Navigate after successful auth
      navigation.navigate('UnifiedDashboard');
    } catch (err) {
      console.error('Auth error:', err);
      
      // Structured error handling using status/code from ApiService
      const code = err.code || err?.details?.code;
      const status = err.status;

      // Explicit network/connection failures (RN often throws 'Network request failed')
      if (code === 'NETWORK_ERROR' || err.isNetworkError || (err.message && err.message.toLowerCase().includes('network request failed'))) {
        const baseUrl = ApiService.getBaseUrl ? ApiService.getBaseUrl() : 'API server';
        const suggestions = err.suggestions || [
          '1. Backend server is running (node server.js in root directory)',
          '2. Server is listening on port 5000',
          '3. For Android emulator: backend should be accessible via 10.0.2.2:5000',
          '4. For iOS simulator: set EXPO_PUBLIC_API_URL=http://localhost:5000/api',
          '5. For physical device: set EXPO_PUBLIC_API_URL=http://YOUR_IP:5000/api',
          '6. Ensure device and computer are on same WiFi network',
        ];
        
        const message = `Cannot reach the server at:\n${baseUrl}\n\n${suggestions.join('\n')}\n\nTo fix:\n- Start backend: cd .. && npm start\n- Set environment variable if needed\n- Restart Expo after setting env vars`;
        
        Alert.alert(
          'Connection Error',
          message,
          [{ text: 'OK' }]
        );
      } else if (code === 'USER_NOT_FOUND' || status === 404 || (err.message && err.message.includes('Account not found'))) {
        Alert.alert(
          'Account Not Found',
          'No account found with this email address. Would you like to create an account?',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Create Account', onPress: () => setIsLogin(false) }
          ]
        );
      } else if (code === 'INVALID_PASSWORD' || status === 401 || (err.message && err.message.includes('Invalid password'))) {
        Alert.alert('Incorrect Password', 'The password you entered is incorrect. Please try again.', [{ text: 'OK' }]);
      } else if ((status === 400 && (err.message && err.message.includes('Email already exists'))) || (err.message && err.message.includes('Email already exists'))) {
        Alert.alert(
          'Account Already Exists',
          'An account with this email already exists. Would you like to sign in instead?',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Sign In', onPress: () => setIsLogin(true) }
          ]
        );
      } else if (err.status === undefined && !err.message) {
        // Generic connectivity problem fallback
        const baseUrl = ApiService.getBaseUrl ? ApiService.getBaseUrl() : 'API server';
        Alert.alert(
          'Connection Error',
          `Cannot reach the server at ${baseUrl}.\n\nMake sure your backend is running and your device/emulator can access it.`,
          [{ text: 'OK' }]
        );
      } else {
        Alert.alert('Authentication Failed', err.message || 'Please try again');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  return (
    <GradientBackground colors={['#667eea', '#764ba2', '#f093fb']}>
      <ScrollableScreen>
        <FadeInView style={styles.container}>
          <Text style={styles.title}>
            {isLogin ? '👋 Welcome Back!' : '🚀 Join Us!'}
          </Text>

          {!isLogin && (
            <Input
              placeholder="Full Name"
              value={name}
              onChangeText={setName}
              error={errors.name}
            />
          )}

          <Input
            placeholder="Email (e.g. john@example.com)"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            error={errors.email}
          />

          <Input
            placeholder="Password (min 6 characters)"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            error={errors.password}
          />

          {!isLogin && (
            <View style={styles.userTypeContainer}>
              <Text style={styles.userTypeLabel}>Choose your starting role:</Text>

            
            <TouchableOpacity
              style={[
                styles.userTypeCard,
                userType === 'freelancer' ? [styles.selectedCard, styles.selectedFreelancer] : null
              ]}
              onPress={() => setUserType('freelancer')}
            >
              <View style={styles.cardIcon}>
                <Text style={styles.iconText}>💼</Text>
              </View>
              <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>Freelancer</Text>
                <Text style={styles.cardSubtitle}>Find projects & build your career</Text>
              </View>
              <View style={styles.checkmark}>
                {userType === 'freelancer' && <Text style={styles.checkmarkIcon}>✓</Text>}
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.userTypeCard,
                userType === 'client' ? [styles.selectedCard, styles.selectedClient] : null
              ]}
              onPress={() => setUserType('client')}
            >
              <View style={styles.cardIcon}>
                <Text style={styles.iconText}>🏢</Text>
              </View>
              <View style={styles.cardContent}>
                <Text style={styles.cardTitle}>Client</Text>
                <Text style={styles.cardSubtitle}>Hire talent & grow your business</Text>
              </View>
              <View style={styles.checkmark}>
                {userType === 'client' && <Text style={styles.checkmarkIcon}>✓</Text>}
              </View>
            </TouchableOpacity>
          </View>
          )}

          {/* Connection Status Indicator */}
          {connectionStatus && (
            <View style={[
              styles.connectionStatus,
              connectionStatus === 'connected' ? styles.connectionStatusConnected : 
              connectionStatus === 'failed' ? styles.connectionStatusFailed : 
              styles.connectionStatusChecking
            ]}>
              {connectionStatus === 'checking' && (
                <ActivityIndicator size="small" color="#ffffff" />
              )}
              <Text style={styles.connectionStatusText}>
                {connectionStatus === 'checking' && 'Testing connection...'}
                {connectionStatus === 'connected' && '✓ Connected to server'}
                {connectionStatus === 'failed' && '✗ Cannot reach server'}
              </Text>
              {connectionStatus === 'failed' && (
                <TouchableOpacity 
                  onPress={async () => {
                    setConnectionStatus('checking');
                    try {
                      const result = await ApiService.testConnection();
                      setConnectionStatus(result.success ? 'connected' : 'failed');
                      if (!result.success && result.suggestions) {
                        Alert.alert('Connection Failed', result.suggestions.join('\n'));
                      }
                    } catch (error) {
                      setConnectionStatus('failed');
                    }
                  }}
                  style={styles.retryButton}
                >
                  <Text style={styles.retryButtonText}>Retry Connection</Text>
                </TouchableOpacity>
              )}
          </View>
          )}

          <Button 
            variant="primary" 
            size="lg" 
            onPress={handleAuth}
            style={[
              styles.authButton,
              connectionStatus === 'failed' && styles.authButtonDisabled
            ]}
            textStyle={styles.authButtonText}
            disabled={connectionStatus === 'failed' || authLoading}
          >
            {authLoading ? '⏳ Please wait...' : (isLogin ? '🔑 Sign In' : '✨ Create Account')}
          </Button>

          <View style={styles.toggleContainer}>
            <Text style={styles.toggleText}>
              {isLogin ? "Don't have an account? " : "Already have an account? "}
            </Text>
            <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
              <Text style={styles.toggleLink}>
                {isLogin ? 'Sign Up' : 'Sign In'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Additional content to make scrolling more noticeable */}
          <View style={styles.featuresContainer}>
            <Text style={styles.featuresTitle}>Why Choose FreelanceHub?</Text>
            
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>🚀</Text>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>Fast & Easy</Text>
                <Text style={styles.featureDescription}>Get started in minutes and find work quickly</Text>
              </View>
            </View>

            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>💰</Text>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>Secure Payments</Text>
                <Text style={styles.featureDescription}>Protected transactions and timely payments</Text>
              </View>
            </View>

            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>🌟</Text>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>Quality Projects</Text>
                <Text style={styles.featureDescription}>Work with top clients on amazing projects</Text>
              </View>
            </View>

            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>🤝</Text>
              <View style={styles.featureContent}>
                <Text style={styles.featureTitle}>24/7 Support</Text>
                <Text style={styles.featureDescription}>Get help whenever you need it</Text>
              </View>
            </View>
          </View>
        </FadeInView>
      </ScrollableScreen>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 40,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  userTypeContainer: {
    marginBottom: 25,
  },
  userTypeLabel: {
    fontSize: 18,
    fontWeight: '700',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  roleHint: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginBottom: 20,
    fontStyle: 'italic',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  userTypeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  selectedCard: {
    // Keep base translucent background; only enhance border and shadow
    borderWidth: 2,
    shadowColor: 'rgba(0,0,0,0.25)',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  selectedFreelancer: {
    borderColor: '#ffd166', // yellow accent for Freelancer (matches Create Account)
    backgroundColor: 'rgba(255, 209, 102, 0.18)', // subtle yellow tint
  },
  selectedClient: {
    borderColor: '#ffd166', // yellow accent to match Freelancer border
    backgroundColor: 'rgba(25, 118, 210, 0.18)', // keep subtle blue tint for differentiation
  },
  cardIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  iconText: {
    fontSize: 24,
  },
  cardContent: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: 18,
  },
  checkmark: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkmarkIcon: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffd166', // match the yellow accent when selected
  },
  authButton: {
    backgroundColor: '#ffffff',
    borderRadius: 28,
    paddingVertical: 18,
    marginTop: 20,
    shadowColor: 'rgba(0,0,0,0.25)',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 2,
    borderColor: '#ffd166', // warm accent border for clarity
  },
  authButtonText: {
    color: '#333333',
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'center',
  },
  toggleContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  toggleText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.8)',
  },
  toggleLink: {
    fontSize: 16,
    fontWeight: '700',
    color: '#ffffff',
    textDecorationLine: 'underline',
  },
  errorText: {
    color: '#ff6b6b',
    fontSize: 14,
    marginBottom: 10,
    marginLeft: 20,
    fontWeight: '500',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  featuresContainer: {
    marginTop: 40,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  featuresTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#ffffff',
    textAlign: 'center',
    marginBottom: 20,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 15,
  },
  featureIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.7)',
    lineHeight: 18,
  },
  connectionStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    borderRadius: 12,
    marginBottom: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  connectionStatusConnected: {
    backgroundColor: 'rgba(76, 175, 80, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(76, 175, 80, 0.5)',
  },
  connectionStatusFailed: {
    backgroundColor: 'rgba(244, 67, 54, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(244, 67, 54, 0.5)',
  },
  connectionStatusChecking: {
    backgroundColor: 'rgba(255, 193, 7, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(255, 193, 7, 0.5)',
  },
  connectionStatusText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
    marginLeft: 8,
    flex: 1,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginLeft: 8,
  },
  retryButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '700',
  },
  authButtonDisabled: {
    opacity: 0.5,
  },
});




















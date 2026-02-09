import React, { useState, useEffect } from 'react';

// Module cache to prevent re-imports
let moduleCache = {
  nav: null,
  screens: null,
  components: null,
  drawerNav: null,
};

async function loadNavigationModules() {
  if (moduleCache.nav) return moduleCache.nav;

  try {
    console.log('[Nav] Loading navigation libraries...');
    const [nav, screens] = await Promise.all([
      import('@react-navigation/native').then(m => ({
        NavigationContainer: m.NavigationContainer,
      })),
      Promise.all([
        import('../screens/AuthScreen').then(m => ({ AuthScreen: m.default })),
        import('../screens/FreelancerDashboard').then(m => ({ FreelancerDashboard: m.default })),
        import('../screens/ClientDashboard').then(m => ({ ClientDashboard: m.default })),
        import('../screens/JobsList').then(m => ({ JobsList: m.default })),
        import('../screens/JobDetailsScreen').then(m => ({ JobDetailsScreen: m.default })),
        import('../screens/PostJobScreen').then(m => ({ PostJobScreen: m.default })),
        import('../screens/ManageJobsScreen').then(m => ({ ManageJobsScreen: m.default })),
        import('../screens/MyApplicationsScreen').then(m => ({ MyApplicationsScreen: m.default })),
        import('../screens/MessagesScreen').then(m => ({ MessagesScreen: m.default })),
        import('../screens/ProfileScreen').then(m => ({ ProfileScreen: m.default })),
        import('../screens/NotificationsScreen').then(m => ({ NotificationsScreen: m.default })),
        import('../screens/SavedJobsScreen').then(m => ({ SavedJobsScreen: m.default })),
        import('../screens/EarningsScreen').then(m => ({ EarningsScreen: m.default })),
        import('../screens/SettingsScreen').then(m => ({ SettingsScreen: m.default })),
        import('../screens/ProjectDetailsScreen').then(m => ({ ProjectDetailsScreen: m.default })),
        import('../screens/JobApplicationsScreen').then(m => ({ JobApplicationsScreen: m.default })),
      ]).then(results => {
        const screenMap = {};
        results.forEach(result => {
          Object.assign(screenMap, result);
        });
        return screenMap;
      }),
    ]);

    moduleCache.nav = nav;
    moduleCache.screens = screens;
    
    console.log('[Nav] Navigation modules loaded');
    return { nav, screens };
  } catch (e) {
    console.error('[Nav] Failed to load navigation modules:', e);
    throw e;
  }
}

async function loadStackNavigator() {
  if (moduleCache.stackNav) return moduleCache.stackNav;
  
  const stackNav = await import('@react-navigation/stack').then(m => ({
    createStackNavigator: m.createStackNavigator,
  }));
  
  moduleCache.stackNav = stackNav;
  return stackNav;
}

async function loadDrawerNavigator() {
  if (moduleCache.drawerNav) return moduleCache.drawerNav;
  
  const drawerNav = await import('@react-navigation/drawer').then(m => ({
    createDrawerNavigator: m.createDrawerNavigator,
  }));
  
  moduleCache.drawerNav = drawerNav;
  return drawerNav;
}

async function loadReactNative() {
  if (moduleCache.reactNative) return moduleCache.reactNative;
  
  const rn = await import('react-native').then(m => ({
    View: m.View,
    Text: m.Text,
    StyleSheet: m.StyleSheet,
    TouchableOpacity: m.TouchableOpacity,
  }));
  
  moduleCache.reactNative = rn;
  return rn;
}

async function loadComponents() {
  if (moduleCache.components) return moduleCache.components;
  
  const comps = await Promise.all([
    import('../components/Icon').then(m => ({ Icon: m.default })),
    import('../constants/theme').then(m => ({ theme: m })),
    import('../context/AppContext').then(m => ({ useApp: m.useApp })),
  ]).then(results => {
    const compMap = {};
    results.forEach(result => {
      Object.assign(compMap, result);
    });
    return compMap;
  });
  
  moduleCache.components = comps;
  return comps;
}

function DrawerContent({ navigation, modules }) {
  if (!modules) return null;
  
  const { View, Text, StyleSheet, TouchableOpacity } = modules.rn;
  const { Icon, theme, useApp } = modules.components;
  const { COLORS, SPACING } = theme;
  
  const { user, logout } = useApp();
  const currentRole = user?.userType || 'freelancer';

  const getMenuItems = () => {
    if (currentRole === 'freelancer') {
      return [
        { icon: 'home', title: 'Dashboard', screen: 'Home' },
        { icon: 'briefcase', title: 'Browse Jobs', screen: 'JobsList' },
        { icon: 'document', title: 'My Applications', screen: 'MyApplications' },
        { icon: 'heart', title: 'Saved Jobs', screen: 'SavedJobs' },
        { icon: 'money', title: 'Earnings', screen: 'Earnings' },
        { icon: 'message', title: 'Messages', screen: 'Messages' },
        { icon: 'notification', title: 'Notifications', screen: 'Notifications' },
        { icon: 'user', title: 'Profile', screen: 'Profile' },
        { icon: 'settings', title: 'Settings', screen: 'Settings' },
      ];
    } else {
      return [
        { icon: 'home', title: 'Dashboard', screen: 'Home' },
        { icon: 'add', title: 'Post Job', screen: 'PostJob' },
        { icon: 'document', title: 'Manage Jobs', screen: 'ManageJobs' },
        { icon: 'search', title: 'Find Freelancers', screen: 'JobsList' },
        { icon: 'message', title: 'Messages', screen: 'Messages' },
        { icon: 'notification', title: 'Notifications', screen: 'Notifications' },
        { icon: 'company', title: 'Company Profile', screen: 'Profile' },
        { icon: 'settings', title: 'Settings', screen: 'Settings' },
      ];
    }
  };

  const styles = StyleSheet.create({
    drawerContainer: { flex: 1, backgroundColor: COLORS.surface },
    drawerHeader: { backgroundColor: COLORS.primary, paddingTop: 50, paddingBottom: SPACING.lg, paddingHorizontal: SPACING.lg },
    profileSection: { flexDirection: 'row', alignItems: 'center' },
    avatarContainer: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#667eea', justifyContent: 'center', alignItems: 'center', marginRight: 15, borderWidth: 3, borderColor: 'rgba(255,255,255,0.3)' },
    avatarText: { fontSize: 24, fontWeight: 'bold', color: 'white' },
    userInfo: { flex: 1 },
    userName: { fontSize: 18, fontWeight: 'bold', color: 'white', marginBottom: 4 },
    userEmail: { fontSize: 14, color: 'rgba(255,255,255,0.8)', marginBottom: 8 },
    statusBadge: { backgroundColor: '#27ae60', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, alignSelf: 'flex-start' },
    statusText: { fontSize: 12, color: 'white', fontWeight: '600' },
    menuSection: { flex: 1, paddingTop: 20 },
    drawerItem: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
    drawerItemText: { fontSize: 16, color: '#2c3e50', fontWeight: '500', flex: 1 },
    drawerArrow: { fontSize: 18, color: '#bdc3c7', fontWeight: 'bold' },
    drawerFooter: { borderTopWidth: 1, borderTopColor: '#f0f0f0', paddingTop: 10 },
    logoutButton: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#e74c3c', marginHorizontal: 20, marginBottom: 20, padding: 16, borderRadius: 12, justifyContent: 'center' },
    logoutText: { fontSize: 16, color: 'white', fontWeight: '600' }
  });

  const menuItems = getMenuItems();

  return (
    <View style={styles.drawerContainer}>
      <View style={styles.drawerHeader}>
        <View style={styles.profileSection}>
          <View style={[styles.avatarContainer, { backgroundColor: currentRole === 'client' ? '#1976d2' : '#667eea' }]}>
            <Text style={styles.avatarText}>{user?.name?.charAt(0) || 'U'}</Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{user?.name || 'User'}</Text>
            <Text style={styles.userEmail}>{user?.email || 'user@example.com'}</Text>
            <View style={[styles.statusBadge, { backgroundColor: currentRole === 'client' ? '#1976d2' : '#27ae60' }]}>
              <Text style={styles.statusText}>● {currentRole === 'client' ? 'Hiring' : 'Available'}</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.menuSection}>
        {menuItems.map((item, index) => (
          <TouchableOpacity key={index} style={styles.drawerItem} onPress={() => navigation.navigate(item.screen)}>
            <Icon name={item.icon} size={20} color={COLORS.textSecondary} />
            <Text style={styles.drawerItemText}>{item.title}</Text>
            <Text style={styles.drawerArrow}>›</Text>
          </TouchableOpacity>
        ))}
      </View>
      
      <View style={styles.drawerFooter}>
        <TouchableOpacity style={styles.logoutButton} onPress={async () => { await logout(); navigation.navigate('Auth'); }}>
          <Text style={styles.logoutText}>🚪 Sign Out</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

export default function AppNavigator() {
  const [allModules, setAllModules] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;

    const initializeNavigator = async () => {
      try {
        console.log('[Nav] Initializing navigator with delayed module loading...');
        
        // CRITICAL: Wait to ensure bridge is absolutely ready
        // This prevents TurboModuleRegistry errors
        // Total: 2000ms (index.js) + 4000ms (App) + 4000ms (AppContent) + 5000ms (AppNav) = ~15000ms
        await new Promise(resolve => setTimeout(resolve, 5000));
        
        const [{ nav, screens }, stackNav, drawerNav, rn, comps] = await Promise.all([
          loadNavigationModules(),
          loadStackNavigator(),
          loadDrawerNavigator(),
          loadReactNative(),
          loadComponents(),
        ]);

        if (mounted) {
          setAllModules({
            nav,
            screens,
            stackNav,
            drawerNav,
            rn,
            components: comps,
          });
        }
      } catch (e) {
        console.error('[Nav] Failed to initialize navigator:', e);
        if (mounted) {
          setError(e);
        }
      }
    };

    initializeNavigator();

    return () => {
      mounted = false;
    };
  }, []);

  if (error) {
    console.error('[Nav] Rendering error state');
    return null;
  }

  if (!allModules) {
    console.log('[Nav] Waiting for modules...');
    return null;
  }

  const { NavigationContainer } = allModules.nav;
  const { createStackNavigator } = allModules.stackNav;
  const { createDrawerNavigator } = allModules.drawerNav;
  const { 
    AuthScreen, FreelancerDashboard, ClientDashboard, JobsList,
    JobDetailsScreen, PostJobScreen, ManageJobsScreen, MyApplicationsScreen,
    MessagesScreen, ProfileScreen, NotificationsScreen, SavedJobsScreen,
    EarningsScreen, SettingsScreen, ProjectDetailsScreen, JobApplicationsScreen 
  } = allModules.screens;
  const { useApp } = allModules.components;

  const Stack = createStackNavigator();
  const Drawer = createDrawerNavigator();

  function UnifiedDrawer({ route }) {
    return (
      <Drawer.Navigator
        drawerContent={(props) => <DrawerContent {...props} modules={allModules} />}
        screenOptions={{
          drawerPosition: 'left',
          drawerType: 'slide',
          headerStyle: { backgroundColor: '#667eea' },
          headerTintColor: 'white',
          headerTitleStyle: { fontWeight: 'bold' },
        }}
      >
        <Drawer.Screen 
          name="Home" 
          component={({ route, navigation }) => {
            const { user } = useApp();
            const currentRole = user?.userType || 'freelancer';
            return currentRole === 'freelancer' ? 
              <FreelancerDashboard route={route} navigation={navigation} /> :
              <ClientDashboard route={route} navigation={navigation} />;
          }}
          options={{ title: '🏠 Dashboard' }}
        />
        <Drawer.Screen name="JobsList" component={JobsList} options={{ title: '💼 Browse Jobs' }} />
        <Drawer.Screen name="MyApplications" component={MyApplicationsScreen} />
        <Drawer.Screen name="Messages" component={MessagesScreen} />
        <Drawer.Screen name="Profile" component={ProfileScreen} />
        <Drawer.Screen name="PostJob" component={PostJobScreen} options={{ title: '➕ Post Job' }} />
        <Drawer.Screen name="ManageJobs" component={ManageJobsScreen} options={{ title: '📋 Manage Jobs' }} />
        <Drawer.Screen name="Notifications" component={NotificationsScreen} options={{ title: '🔔 Notifications' }} />
        <Drawer.Screen name="SavedJobs" component={SavedJobsScreen} options={{ title: '❤️ Saved Jobs' }} />
        <Drawer.Screen name="Earnings" component={EarningsScreen} options={{ title: '💰 Earnings' }} />
        <Drawer.Screen name="Settings" component={SettingsScreen} options={{ title: '⚙️ Settings' }} />
      </Drawer.Navigator>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Auth">
        <Stack.Screen name="Auth" component={AuthScreen} options={{ headerShown: false }} />
        <Stack.Screen name="UnifiedDashboard" component={UnifiedDrawer} options={{ headerShown: false }} />
        <Stack.Screen name="JobDetails" component={JobDetailsScreen} />
        <Stack.Screen name="PostJob" component={PostJobScreen} />
        <Stack.Screen name="ManageJobs" component={ManageJobsScreen} options={{ title: '📋 Manage My Jobs' }} />
        <Stack.Screen name="ProjectDetails" component={ProjectDetailsScreen} options={{ title: 'Project Details' }} />
        <Stack.Screen name="Reviews" component={SettingsScreen} options={{ title: '⭐ Reviews' }} />
        <Stack.Screen name="Support" component={SettingsScreen} options={{ title: '❓ Help & Support' }} />
        <Stack.Screen name="JobApplications" component={JobApplicationsScreen} options={{ title: '📋 Job Applications' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

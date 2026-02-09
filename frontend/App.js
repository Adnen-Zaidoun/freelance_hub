
import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import theme from './src/constants/theme';
import ErrorBoundary from './src/components/ErrorBoundary';

let CachedModules = null;

async function loadAllModulesSequentially() {
  if (CachedModules) return CachedModules;
  try {
    const contextModule = await import('./src/context/AppContext');
    CachedModules = {
      AppProvider: contextModule.AppProvider,
      useApp: contextModule.useApp,
      NavigationContainer,
      createStackNavigator,
      createDrawerNavigator,
      theme,
      screens: {}
    };
    return CachedModules;
  } catch (e) {
    throw e;
  }
}

function AppContent() {
  const [AppNavigator, setAppNavigator] = useState(null);

  useEffect(() => {
    let mounted = true;
    const loadNavigator = async () => {
      try {
        const navModule = await import('./src/navigation/AppNavigator');
        if (mounted) setAppNavigator(() => navModule.default);
      } catch (e) {}
    };
    loadNavigator();
    return () => { mounted = false; };
  }, []);

  if (!AppNavigator) return null;
  return <AppNavigator />;
}

export default function App() {
  const [AppProvider, setAppProvider] = useState(null);

  useEffect(() => {
    let mounted = true;
    const loadApp = async () => {
      try {
        const modules = await loadAllModulesSequentially();
        if (mounted) setAppProvider(() => modules.AppProvider);
      } catch (e) {}
    };
    loadApp();
    return () => { mounted = false; };
  }, []);

  if (!AppProvider) return null;
  return (
    <ErrorBoundary>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </ErrorBoundary>
  );
}

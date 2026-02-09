const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Ensure Metro can resolve Reanimated's .cjs files when bundling
config.resolver.sourceExts.push('cjs');

module.exports = config;

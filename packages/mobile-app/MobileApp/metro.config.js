const path = require('path');
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

const defaultConfig = getDefaultConfig(__dirname);

// Path to the monorepo root
const workspaceRoot = path.resolve(__dirname, '../..');

const config = {
  watchFolders: [
    // Tell Metro to watch shared packages
    path.resolve(workspaceRoot, 'shared-utils'),
    path.resolve(workspaceRoot, 'backend'),
  ],
  resolver: {
    // Map imports like "shared-utils" to the actual folder
    extraNodeModules: {
      'shared-utils': path.resolve(workspaceRoot, 'packages/shared-utils'),
      backend: path.resolve(workspaceRoot, 'packages/backend'),
    },
  },
};

module.exports = mergeConfig(defaultConfig, config);

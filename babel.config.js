module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    'react-native-reanimated/plugin',
    [
      'module-resolver',
      {
        root: ['./src'],
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        alias: {
          '@components': './src/components',
          '@screens': './src/screens',
          '@services': './src/services',
          '@stores': './src/stores',
          '@models': './src/models',
          '@utils': './src/utils',
          '@hooks': './src/hooks',
          '@theme': './src/theme',
          '@types': './src/types',
          '@navigation': './src/navigation',
        },
      },
    ],
  ],
};

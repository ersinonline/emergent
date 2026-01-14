module.exports = {
  presets: ['babel-preset-expo'],
  plugins: [
    'nativewind/babel',
    [
      'module-resolver',
      {
        root: ['./'],
        extensions: ['.ts', '.tsx', '.js', '.json'],
        alias: {
          '@screens': './frontend/src/screens',
          '@components': './frontend/src/components',
          '@navigation': './frontend/src/navigation',
          '@services': './frontend/src/services',
          '@store': './frontend/src/store',
          '@hooks': './frontend/src/hooks'
        }
      }
    ]
  ],
}

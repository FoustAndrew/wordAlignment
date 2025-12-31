// "For the word of God is quick, and powerful..." - Hebrews 4:12 (KJV)
// Babel configuration for Word Alignment Tool - Kingdom TranslationCore
// Modernized for Node 18+ and Babel 7+

module.exports = {
  presets: [
    [
      '@babel/preset-env',
      {
        targets: {
          node: '18'
        },
        modules: 'auto'
      }
    ],
    [
      '@babel/preset-react',
      {
        runtime: 'classic'
      }
    ]
  ],
  plugins: [
    ['@babel/plugin-proposal-decorators', { legacy: true }],
    ['@babel/plugin-proposal-class-properties', { loose: true }]
  ],
  sourceMaps: 'inline'
};

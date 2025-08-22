module.exports = {
    extends: [
      // other base configs like 'eslint:recommended' or 'plugin:react/recommended'
      'plugin:react-hooks/recommended',
    ],
    plugins: ['react-hooks'],
    "env": {
      "node": true,
      "es6": true
    },
    rules: {
      'react-hooks/rules-of-hooks': 'error', // Checks rules of Hooks
      'react-hooks/exhaustive-deps': 'warn', // Checks effect dependencies
    },
  };
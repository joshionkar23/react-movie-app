const path = require('path');

module.exports = {
  mode: 'development', // or 'production'
  entry: './src/index.js', // Path to your main React app entry point
  output: {
    filename: 'bundle.js', // Name of the output bundled file
    path: path.resolve(__dirname, 'dist'), // Output directory
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/, // Apply this rule to .js and .jsx files
        exclude: /node_modules/, // Exclude the node_modules folder
        use: {
          loader: 'babel-loader', // Use babel-loader to transpile JavaScript
          options: {
            presets: ['@babel/preset-env', '@babel/preset-react'], // Babel presets
          },
        },
      },
    ],
  },
  resolve: {
    extensions: ['.js', '.jsx'], // Resolve .js and .jsx extensions
  },
  devServer: {
    contentBase: path.join(__dirname, "public"),
    open: true, // Automatically open the browser
    port: 3000, // Specify the port to use
  },
};
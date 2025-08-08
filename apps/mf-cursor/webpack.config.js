const { ModuleFederationPlugin } = require('webpack').container;
const { join } = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development',
  entry: './src/bootstrap.tsx',
  output: {
    path: join(__dirname, 'dist'),
    publicPath: 'http://localhost:4200/',
  },
  resolve: {
    extensions: ['.ts', '.tsx', '.js', '.jsx'],
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: 'babel-loader',
        exclude: /node_modules/,
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
    ],
  },
  devServer: {
    port: 4200,
    historyApiFallback: true,
  },
  plugins: [
    new ModuleFederationPlugin({
      name: 'mainApp',
      filename: 'remoteEntry.js',
      remotes: {
        buttonApp: 'buttonApp@http://localhost:4201/remoteEntry.js',
      },
      shared: {
        react: { singleton: true, eager: true, requiredVersion: false },
        'react-dom': { singleton: true, eager: true, requiredVersion: false },
      },
    }),
    new HtmlWebpackPlugin({
      template: './src/index.html',
    }),
  ],
};

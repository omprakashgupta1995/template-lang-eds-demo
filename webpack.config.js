const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const FileManagerPlugin = require('filemanager-webpack-plugin');
const { InjectManifest } = require('workbox-webpack-plugin');

module.exports = {
  mode: 'production',
  context: __dirname,
  entry: [
    path.resolve(__dirname, 'scripts/aem.js'),
    path.resolve(__dirname, 'scripts/delayed.js'),
    path.resolve(__dirname, 'scripts/scripts.js'),
  ],
  output: {
    filename: 'bundle.js',
    path: path.resolve(__dirname, 'build'),
    publicPath: '/build/',
  },
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        include: path.resolve(__dirname, 'blocks'),
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            presets: ['@babel/preset-env', '@babel/preset-react'],
            plugins: [
              '@babel/plugin-syntax-dynamic-import',
            ],
          },
        },
      },
      {
        test: /\.css$/i,
        use: ['style-loader', 'css-loader'],
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      filename: './head.html',
      template: './head.template.html',
      inject: 'body',
      scriptLoading: 'module',
      publicPath: './build/',
    }),
    new FileManagerPlugin({
      events: {
        onEnd: {
          copy: [
            {
              source: path.resolve(__dirname, 'build', 'head.html'),
              destination: path.resolve(__dirname, './', 'head.html'),
            },

            {
              source: path.resolve(__dirname, './', 'favicon.ico'),
              destination: path.resolve(__dirname, 'build', 'favicon.ico'),
            },
          ],
        },
      },
    }),
    new InjectManifest({
      swSrc: './scripts/serviceworker/src-sw.js',
      swDest: 'sw.js',
    }),
  ],
  resolve: {
    alias: {
      '@blocks': path.resolve(__dirname, 'blocks'),
    },
    extensions: ['.js', '.jsx'],
  },
};

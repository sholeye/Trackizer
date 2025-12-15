const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const { CleanWebpackPlugin } = require('clean-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

const filenames = [
  'app-layout',
  'budget',
  'calender',
  'card',
  'dashboard',
  'forgot-password',
  'confirm-password',
  'reset-password',
  'new-subscription',
  'new-card',
  'new-category',
  'profile',
  'signin',
  'signup',
  'subscription-details',
  'welcome',
];

module.exports = {
  mode: 'development', // Change to 'production' for final build
  entry: './public/script/script.js', // Your main JS file
  devtool: 'inline-source-map',
  output: {
    filename: 'bundle.js', // Output JS file name
    path: path.resolve(__dirname, 'dist'), // Output folder
    clean: true, // Deletes old files in 'dist/' before building
    publicPath: '/',
  },
  module: {
    rules: [
      // CSS & SASS Loader
      {
        test: /\.(css|scss)$/,
        use: [
          MiniCssExtractPlugin.loader,
          'css-loader',
          'sass-loader',
        ],
      },
      // Image Loader
      {
        test: /\.(png|jpe?g|gif|svg|webp)$/i,
        type: 'asset/resource',
        generator: {
          filename: 'images/[name][ext]', // Puts images in 'dist/images'
        },
      },
    ],
  },
  plugins: [
    ...filenames.map(
      (filename) =>
        new HtmlWebpackPlugin({
          template: `./dev-data/templates/${filename}.html`,
          filename: `${filename}.html`,
        })
    ),
    new HtmlWebpackPlugin({
      template: './public/index.html',
      filename: 'index.html',
    }),
    new CleanWebpackPlugin(), // Cleans old dist files
    new MiniCssExtractPlugin({ filename: 'styles.css' }), // Extracts CSS
    new CopyWebpackPlugin({
      patterns: [{ from: './public/assets', to: 'assets' }], // Copy ASSETS {IMAGES, HTML TEPLATE} to dist
    }),
  ],
  devServer: {
    // static: path.resolve(__dirname, 'dist/client'), // Serve files from 'dist/'
    port: 8080,
    open: true, // Auto open browser
    hot: true, // Enable hot reload
    liveReload: true,
    historyApiFallback: {
      rewrites: [{ from: /./, to: '/index.html' }],
    },
    watchFiles: ['public/**/*.html'], // Watch all files for changes

    proxy: [
      {
        context: ['/api'],
        target: 'https://trackizer-backend.onrender.com/',
        changeOrigin: true,
        secure: false,
      },
    ],
  },
};

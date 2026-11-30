const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

module.exports = (env, argv = {}) => {
  const isProduction = (argv.mode || process.env.NODE_ENV) === 'production';

  return {
    entry: {
      popup: './src/popup.js',
      background: './src/index.js',
      offscreen: './src/offscreen/offscreen.js',
    },
    output: {
      path: path.resolve(__dirname, 'extension'),
      filename: '[name].js',
      clean: true,
      // `self` resolves to window in the popup and to the worker global in the
      // MV3 background service worker.
      globalObject: 'self',
    },
    module: {
      rules: [
        {
          test: /\.(js|jsx)$/,
          exclude: /node_modules/,
          use: {
            loader: 'babel-loader',
            options: {
              presets: ['@babel/preset-env', '@babel/preset-react'],
            },
          },
        },
        {
          test: /\.css$/,
          use: ['style-loader', 'css-loader'],
        },
        {
          test: /\.scss$/,
          use: ['style-loader', 'css-loader', 'sass-loader'],
        },
        {
          test: /\.(png|jpg|jpeg|gif|svg)$/,
          type: 'asset/resource',
        },
      ],
    },
    plugins: [
      new HtmlWebpackPlugin({
        template: './src/popup.html',
        filename: 'popup.html',
        chunks: ['popup'],
      }),
      new HtmlWebpackPlugin({
        template: './src/offscreen/offscreen.html',
        filename: 'offscreen.html',
        chunks: ['offscreen'],
      }),
      new CopyWebpackPlugin({
        patterns: [
          { from: 'public/manifest.json', to: 'manifest.json' },
          { from: 'public/assets', to: 'assets' },
          { from: 'src/theme-init.js', to: 'theme-init.js' },
        ],
      }),
    ],
    resolve: {
      extensions: ['.js', '.jsx', '.scss', '.css'],
    },
    mode: isProduction ? 'production' : 'development',
    devtool: isProduction ? false : 'source-map',
    target: 'web',

    stats: {
      colors: true,
      chunks: false,
    },
  };
};

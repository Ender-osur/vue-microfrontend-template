const HtmlWebpackPlugin = require('html-webpack-plugin');
const { VueLoaderPlugin } = require('vue-loader');
const { ModuleFederationPlugin } = require('webpack').container;
const path = require('path');

module.exports = (env, argv) => {
  const isProduction = argv.mode === 'production';

  return {
    entry: './src/main.ts',
    mode: argv.mode || 'development',
    
    // Source maps para debugging
    devtool: isProduction ? 'source-map' : 'eval-cheap-module-source-map',
    
    devServer: {
      port: 8080,
      open: true,
      hot: true,
      liveReload: true,
      headers: {
        'Cache-Control': 'no-store',
      },
      client: {
        overlay: {
          errors: true,
          warnings: false,
        },
        progress: true,
      },
    },
    
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: isProduction ? '[name].[contenthash].js' : '[name].js',
      chunkFilename: isProduction ? '[name].[contenthash].js' : '[name].js',
      publicPath: 'auto',
      clean: true, // Limpia la carpeta dist antes de cada build
    },
    
    optimization: {
      runtimeChunk: 'single',
      splitChunks: isProduction ? {
        chunks: 'all',
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            priority: 10,
          },
        },
      } : false,
    },
    
    resolve: {
      extensions: ['.ts', '.tsx', '.vue', '.js', '.json'],
      alias: {
        '@': path.resolve(__dirname, 'src'),
        'vue': 'vue/dist/vue.esm-bundler.js',
      },
    },
    
    module: {
      rules: [
        { 
          test: /\.vue$/, 
          loader: 'vue-loader' 
        },
        {
          test: /\.tsx?$/,
          loader: 'ts-loader',
          exclude: /node_modules/,
          options: {
            appendTsSuffixTo: [/\.vue$/],
            transpileOnly: true,
          }
        },
        { 
          test: /\.js$/, 
          loader: 'babel-loader', 
          exclude: /node_modules/ 
        },
        {
          test: /\.css$/,
          use: ['style-loader', 'css-loader']
        },
      ],
    },
    
    plugins: [
      new VueLoaderPlugin(),
      new ModuleFederationPlugin({
        name: 'hostApp',
        remotes: {
          remoteApp: isProduction 
            ? 'remoteApp@/remoteEntry.js' 
            : 'remoteApp@http://localhost:3001/remoteEntry.js',
        },
        shared: {
          vue: { 
            singleton: true, 
            eager: true, 
            requiredVersion: '^3.0.0' 
          },
        },
      }),
      new HtmlWebpackPlugin({
        template: './index.html',
        inject: 'body',
        minify: isProduction ? {
          removeComments: true,
          collapseWhitespace: true,
        } : false,
      }),
    ],
    
    // Configuración de rendimiento
    performance: {
      hints: isProduction ? 'warning' : false,
      maxEntrypointSize: 512000,
      maxAssetSize: 512000,
    },
    
    // Mejor output en consola
    stats: {
      colors: true,
      modules: false,
      children: false,
      chunks: false,
      chunkModules: false,
    },
  };
};

const HtmlWebpackPlugin = require('html-webpack-plugin');
const { VueLoaderPlugin } = require('vue-loader');
const { ModuleFederationPlugin } = require('webpack').container;
const path = require('path');

// Timestamp que solo se actualiza cuando webpack hace rebuild
let lastBuildTimestamp = Date.now();

// Plugin personalizado para actualizar el timestamp después de cada build
class UpdateTimestampPlugin {
    apply(compiler) {
        compiler.hooks.done.tap('UpdateTimestampPlugin', () => {
            lastBuildTimestamp = Date.now();
            console.log('🔄 Remote actualizado:', new Date(lastBuildTimestamp).toLocaleTimeString());
        });
    }
}

module.exports = (env, argv) => {
    const isProduction = argv.mode === 'production';

    return {
        entry: './src/main.ts',
        mode: argv.mode || 'development',
        
        // Source maps para debugging
        devtool: isProduction ? 'source-map' : 'eval-cheap-module-source-map',
        
        devServer: {
            port: 3001,
            open: true,
            hot: false,
            liveReload: true,
            headers: {
                'Access-Control-Allow-Origin': '*',
                'Cache-Control': 'no-store',
            },
            client: {
                overlay: {
                    errors: true,
                    warnings: false,
                },
                progress: true,
            },
            setupMiddlewares: (middlewares, devServer) => {
                devServer.app.get("/remote-timestamp", (req, res) => {
                    res.json({ updatedAt: lastBuildTimestamp });
                });
                return middlewares;
            },
        },
        
        output: {
            path: path.resolve(__dirname, 'dist'),
            filename: isProduction ? '[name].[contenthash].js' : '[name].js',
            chunkFilename: isProduction ? '[name].[contenthash].js' : '[name].js',
            publicPath: isProduction ? 'auto' : 'http://localhost:3001/',
            clean: true, // Limpia la carpeta dist antes de cada build
            uniqueName: 'remoteApp',
        },
        
        optimization: {
            runtimeChunk: false,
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
            new UpdateTimestampPlugin(),
            new ModuleFederationPlugin({
                name: 'remoteApp',
                filename: 'remoteEntry.js',
                exposes: {
                    './RemoteComponent': './src/RemoteComponent.vue',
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

const fs = require('fs');
const path = require('path');
const webpack = require('webpack');
const CopyPlugin = require('copy-webpack-plugin');
const { defineConfig } = require('@vue/cli-service');

module.exports = defineConfig({
	devServer: {
		devMiddleware: {
			writeToDisk: true,
		},
		static: {
			watch: {
				ignored: [/node_modules/],
			},
		},
		client: {
			overlay: {
				runtimeErrors: (error) => {
					if (error.message.includes('ResizeObserver loop completed with undelivered notifications')) {
						return false;
					}
					return true;
				},
			},
		},
	},
	pages: {
		index: {
			entry: 'src/pages/index/index.js',
			template: '../backend/views/index.ejs',
			filename: 'index.ejs',
			chunks: ['chunk-vendors', 'chunk-common', 'index'],
		},
		login: {
			entry: 'src/pages/login/login.js',
			template: '../backend/views/login.ejs',
			filename: 'login.ejs',
			chunks: ['chunk-vendors', 'chunk-common', 'login'],
		},
	},
	configureWebpack: {
		plugins: [
			new CopyPlugin({
				patterns: [
					{
						from: path.join(__dirname, './src/assets/img/favicon.ico'),
						to: path.join(__dirname, './dist'),
					},
				],
			}),
			new webpack.DefinePlugin({
				__VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false',
			}),
		],
		devtool: 'source-map',
	},
	chainWebpack: (config) => {
		config.module
			.rule('ejs')
			.test(/\.ejs$/i)
			.use('raw-loader')
			.loader('raw-loader')
			.end();
	},
});

// @ts-nocheck
/* eslint-disable @typescript-eslint/no-var-requires */

const { i18n } = require('./next-i18next.config');
const path = require('path');
const withSass = require('@zeit/next-sass');
const withImages = require('next-images');
const withPlugins = require('next-compose-plugins');

module.exports = withSass({
  cssModules: false,
});

module.exports = withPlugins([
  {
    webpack(config, { isServer }) {
      // Since Webpack 5 doesn't enable WebAssembly by default, we should do it manually
      config.experiments = { asyncWebAssembly: true };

      if (isServer) {
        config.output.webassemblyModuleFilename = './../static/wasm/[modulehash].wasm';
      } else {
        config.output.webassemblyModuleFilename = 'static/wasm/[modulehash].wasm';
      }

      return config;
    },
  },
  {
    i18n,
  },
  {
    sassOptions: {
      includePaths: [path.join(__dirname, 'styles')],
    },
  },
  {
    images: {
      disableStaticImages: true,
    },
  },
  [withImages],
  {
    experimental: {
      esmExternals: false,
    },
  },
  {
    typescript: {
      ignoreBuildErrors: true,
    },
  },
  {
    async rewrites() {
      return [
        // Matches any path that starts with /store and redirects it to /
        { source: '/suntorymarket', destination: '/' },
        { source: '/suntorymarket/en', destination: '/' },
        { source: '/suntorymarket/:slug*', destination: '/:slug*' },

        { source: '/marketpoly', destination: '/' },
        { source: '/marketpoly/en', destination: '/' },
        { source: '/marketpoly/:slug*', destination: '/:slug*' },

        { source: '/newsuntory', destination: '/' },
        { source: '/newsuntory/en', destination: '/' },
        { source: '/newsuntory/:slug*', destination: '/:slug*' },

        { source: '/yeny', destination: '/' },
        { source: '/yeny/en', destination: '/' },
        { source: '/yeny/:slug*', destination: '/:slug*' },

        { source: '/thoy', destination: '/' },
        { source: '/thoy/en', destination: '/' },
        { source: '/thoy/:slug*', destination: '/:slug*' },

        { source: '/triensale2313', destination: '/' },
        { source: '/triensale2313/en', destination: '/' },
        { source: '/triensale2313/:slug*', destination: '/:slug*' },

        { source: '/ekotek1', destination: '/' },
        { source: '/ekotek1/en', destination: '/' },
        { source: '/ekotek1/:slug*', destination: '/:slug*' },

        { source: '/hanh', destination: '/' },
        { source: '/hanh/en', destination: '/' },
        { source: '/hanh/:slug*', destination: '/:slug*' },

        { source: '/trang', destination: '/' },
        { source: '/trang/en', destination: '/' },
        { source: '/trang/:slug*', destination: '/:slug*' },

        { source: '/phong', destination: '/' },
        { source: '/phong/en', destination: '/' },
        { source: '/phong/:slug*', destination: '/:slug*' },

        { source: '/hiep', destination: '/' },
        { source: '/hiep/en', destination: '/' },
        { source: '/hiep/:slug*', destination: '/:slug*' },

        { source: '/trien', destination: '/' },
        { source: '/trien/en', destination: '/' },
        { source: '/trien/:slug*', destination: '/:slug*' },

        { source: '/trien-avax', destination: '/' },
        { source: '/trien-avax/en', destination: '/' },
        { source: '/trien-avax/:slug*', destination: '/:slug*' },

        { source: '/toan-avax', destination: '/' },
        { source: '/toan-avax/en', destination: '/' },
        { source: '/toan-avax/:slug*', destination: '/:slug*' },

        { source: '/phong-avax', destination: '/' },
        { source: '/phong-avax/en', destination: '/' },
        { source: '/phong-avax/:slug*', destination: '/:slug*' },
      ];
    },
  },
]);

// Taro 项目主配置文件
import { defineConfig } from '@tarojs/cli'

export default defineConfig({
  projectName: 'heartWall-weapp',
  date: '2025-11-11',
  designWidth: 750,
  deviceRatio: {
    640: 2.34 / 2,
    750: 1,
    828: 1.81 / 2,
  },
  sourceRoot: 'src',
  outputRoot: process.env.TARO_ENV === 'h5' ? 'dist-h5' : 'dist',
  // 框架与插件配置
  plugins: ['@tarojs/plugin-framework-react'],
  framework: 'react',
  compiler: 'webpack5',
  cache: { enable: true },
  alias: {
    '@': require('path').resolve(__dirname, '..', 'src'),
  },
  // 小程序端构建配置
  mini: {
    // 增加模板递归层级，避免组件类型映射错误
    // 默认值是 16，增加到 20 可以支持更深的组件嵌套
    baseLevel: 20,
    // 复制原生组件到 dist 目录
    copy: {
      patterns: [
        { from: 'src/components/native-textarea/', to: 'dist/components/native-textarea/' }
      ]
    },
    // 配置需要编译的 npm 包（确保所有依赖都被转译为 ES5）
    esnextModules: ['@reduxjs/toolkit', 'react-redux'],
    webpackChain(chain) {
      // 修复 Webpack 5 在小程序中的运行时问题
      chain.optimization.runtimeChunk({
        name: 'runtime'
      })
      
      // 修改 babel-loader 规则，确保处理 node_modules 中的 ES6+ 代码
      chain.module
        .rule('script')
        .test(/\.(js|jsx|ts|tsx)$/)
        .exclude
          .clear()
          .add(/node_modules[\\/](?!(@reduxjs[\\/]toolkit|react-redux))/)
          .end()
      
      chain.merge({
        output: {
          globalObject: 'wx',
          // 配置输出环境为 ES5
          environment: {
            arrowFunction: false,
            const: false,
            destructuring: false,
            forOf: false,
          }
        }
      })
      // 确保路径别名正确解析
      chain.resolve.alias
        .set('@', require('path').resolve(__dirname, '..', 'src'))
    },
    // 配置需要额外编译的 npm 包
    commonChunks: ['runtime', 'vendors', 'taro', 'common'],
    postcss: {
      pxtransform: {
        enable: true,
        config: {},
      },
      cssModules: {
        enable: true,
        config: {
          namingPattern: 'module',
          generateScopedName: '[name]__[local]___[hash:base64:5]',
        },
      },
    },
    // 配置 Sass 别名解析
    sassLoaderOption: {
      additionalData: `$prefix: '@/';`,
      sassOptions: {
        includePaths: [process.cwd() + '/src']
      }
    },
    miniCssExtractPluginOption: {
      ignoreOrder: true,
    },
  },
  // H5 端构建配置（可用于本地浏览器调试）
  h5: {
    publicPath: process.env.PUBLIC_PATH || '/',
    staticDirectory: 'static',
    esnextModules: ['taro-ui'],
    postcss: {
      autoprefixer: {
        enable: true,
        config: {},
      },
      cssModules: {
        enable: true,
        config: {
          namingPattern: 'module',
          generateScopedName: '[name]__[local]___[hash:base64:5]',
        },
      },
    },
  },
})
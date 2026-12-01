// 应用路由与窗口配置
export default defineAppConfig({
  pages: [
    'pages/discover/index',
    'pages/journal-post/index',
    'pages/login/index',
    'pages/wall-map/index',
    'pages/activities/index',
    'pages/notifications/index',
    'pages/profile/index',
    'pages/settings/index',
    'pages/search/index',
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#ffffff',
    navigationBarTitleText: '心墙',
    navigationBarTextStyle: 'black',
  },
  permission: {
    'scope.userLocation': {
      desc: '用于渲染附近的心墙地图气泡与动态',
    },
  },
  requiredPrivateInfos: ['getLocation'],
  // 启用按需注入，优化启动性能
  lazyCodeLoading: 'requiredComponents',
})

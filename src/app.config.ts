// 应用路由与窗口配置
export default defineAppConfig({
  pages: [
    'pages/login/index',
    'pages/discover/index',
    'pages/wall-map/index',
    'pages/activities/index',
    'pages/notifications/index',
    'pages/profile/index',
    'pages/settings/index',
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#ffffff',
    navigationBarTitleText: 'HeartWall',
    navigationBarTextStyle: 'black',
  }
})

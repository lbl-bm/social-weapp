// 应用路由与窗口配置
export default defineAppConfig({
  pages: [
    'pages/login/index',
    'pages/discover/index',
    'pages/activities/index',
    'pages/notifications/index',
    'pages/profile/index',
    'pages/profile-edit/index',
    'pages/tag-select/index',
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#ffffff',
    navigationBarTitleText: '兴趣交友',
    navigationBarTextStyle: 'black',
  },
  tabBar: {
    color: '#999999',
    selectedColor: '#FF6B6B',
    backgroundColor: '#ffffff',
    borderStyle: 'black',
    list: [
      { pagePath: 'pages/discover/index', text: '首页' },
      { pagePath: 'pages/activities/index', text: '发现' },
      { pagePath: 'pages/notifications/index', text: '互动' },
      { pagePath: 'pages/profile/index', text: '我的' }
    ]
  }
})

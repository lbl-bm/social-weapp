// 应用路由与窗口配置
export default defineAppConfig({
  pages: [
    'pages/home/index',
    'pages/wall/index',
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
      { 
        pagePath: 'pages/home/index', 
        text: '发现',
        // iconPath: 'assets/tab-home.png',
        // selectedIconPath: 'assets/tab-home-active.png'
      },
      { 
        pagePath: 'pages/wall/index', 
        text: '心愿墙',
        // iconPath: 'assets/tab-wall.png',
        // selectedIconPath: 'assets/tab-wall-active.png'
      }
    ]
  }
})
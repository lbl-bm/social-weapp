# 心墙

心墙是一款 Taro 和 React 编写的社区小程序。你可以浏览墙纸、待办和心情，给动态合拍、收藏或评论，也可以发布自己的心情。地图使用示意坐标。示例动态为虚构内容，个人操作只保存在当前设备。

[打开浏览器演示](https://lbl-bm.github.io/social-weapp/)

## 本地运行

使用 Node.js 24。在项目根目录执行：

```sh
npm ci
npm run build:weapp
```

在微信开发者工具导入项目根目录。项目配置使用游客 AppID，小程序文件输出到 `dist/`。持续开发可运行 `npm run dev:weapp`。

同一份页面也可在浏览器运行：

```sh
npm run build:h5
npx serve dist-h5
```

## 界面约定

发现、地图、个人页和动态详情共用 `src/styles/design-tokens.scss` 中的灰阶、字号、间距、圆角与过渡速度。默认界面从 `src/modules/heartwall/` 组合。分段选择器移动同一个选中底板，搜索和评论输入保留系统键盘行为，开启减少动效后立即切换状态。

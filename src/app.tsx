import React, { PropsWithChildren, useEffect } from 'react'
import './app.scss'

// 应用入口组件：负责应用级生命周期与全局样式，只渲染 children
export default function App(props: PropsWithChildren<unknown>) {
  // 应用启动时机，可用于初始化逻辑
  useEffect(() => {
    // 在此可进行全局初始化，如日志上报、权限检查等
  }, [])

  // Taro 要求返回 children 以挂载页面
  return props.children as React.ReactElement
}
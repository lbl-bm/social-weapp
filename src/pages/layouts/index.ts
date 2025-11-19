// layouts目录统一导出
import BaseLayout from './BaseLayout'
import MainLayout from './MainLayout'
import layoutWrapper, { withLayout } from './layoutWrapper'

export {
  BaseLayout,
  MainLayout,
  layoutWrapper,
  withLayout
}

// 默认导出layoutWrapper
export default layoutWrapper
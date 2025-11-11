// layouts目录统一导出
import BaseLayout from './BaseLayout'
import TabLayout from './TabLayout'
import MainLayout from './MainLayout'
import layoutWrapper, { withLayout } from './layoutWrapper'

export {
  BaseLayout,
  TabLayout,
  MainLayout,
  layoutWrapper,
  withLayout
}

// 默认导出layoutWrapper
export default layoutWrapper
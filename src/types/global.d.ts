// 全局类型声明：为 Taro 配置宏与 CLI 模块提供最小类型支持

// Taro 配置宏（在编译期被处理），为避免 TS 报未定义错误进行声明
declare const defineAppConfig: (config: Record<string, any>) => any
declare const definePageConfig: (config: Record<string, any>) => any

// Taro CLI 的类型声明占位（仅用于配置文件的类型提示）
declare module '@tarojs/cli' {
  export function defineConfig(config: any): any
}
declare module '*.svg' {
  const path: string
  export default path
}

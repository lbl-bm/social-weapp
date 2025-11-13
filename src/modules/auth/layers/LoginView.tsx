// 登录页面的纯视图组件
import React from 'react'
import { View, Text, Button } from '@tarojs/components'
import './LoginView.scss'

interface LoginViewProps {
  loading: boolean
  handleWechatLogin: () => void
}

export default function LoginView({ loading, handleWechatLogin }: LoginViewProps) {
  return (
    <View className="login-container">
      <View className="login-content">
        <View className="login-header">
          <Text className="login-title">兴趣交友</Text>
          <Text className="login-subtitle">发现志同道合的朋友</Text>
        </View>

        <View className="login-body">
          <Button
            className="login-button"
            onClick={handleWechatLogin}
            onTap={handleWechatLogin}
            disabled={loading}
            loading={loading}
          >
            {loading ? '登录中...' : '微信授权登录'}
          </Button>

          <Text className="login-tip">
            登录即表示同意用户协议和隐私政策
          </Text>
        </View>
      </View>
    </View>
  )
}


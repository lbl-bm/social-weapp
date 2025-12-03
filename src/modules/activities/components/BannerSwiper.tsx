import React from 'react'
import { View, Text, Swiper, SwiperItem } from '@tarojs/components'
import type { Banner } from '../types'

type Props = {
  banners: Banner[]
  onBannerClick: (banner: Banner) => void
}

export const BannerSwiper: React.FC<Props> = ({ banners, onBannerClick }) => {
  return (
    <View className="banner-section">
      {banners.length > 0 ? (
        <Swiper
          className="banner-swiper"
          indicatorDots
          autoplay
          circular
          interval={3000}
          duration={500}
        >
          {banners.map((banner) => (
            <SwiperItem key={banner.id}>
              <View
                className="banner-item"
                onClick={() => onBannerClick(banner)}
              >
                <View className="banner-placeholder"></View>
                <View className="banner-overlay">
                  <Text className="banner-title">{banner.title}</Text>
                </View>
              </View>
            </SwiperItem>
          ))}
        </Swiper>
      ) : (
        <View className="banner-placeholder-empty">
          <Text className="banner-empty-text">暂无活动</Text>
        </View>
      )}
    </View>
  )
}

import React from 'react'
import { View, MovableArea, MovableView, Text } from '@tarojs/components'
import useWallMapViewModel from '../hooks/useWallMapViewModel'
import './WallMapView.scss'

// 视图组件：二维格网地图与气泡渲染
export default function WallMapView() {
  const { viewport, contentSize, zoom, bubbles, handleScale } = useWallMapViewModel()

  return (
    <View className="wall-map-container">
      {/* MovableArea 提供可平移缩放的区域 */}
      <MovableArea className="map-area" style={{ width: `${viewport.width}px`, height: `${viewport.height - 100}px` }}>
        <MovableView
          className="map-content"
          direction="all"
          inertia
          scale
          scaleMin={0.6}
          scaleMax={2}
          scaleValue={zoom}
          onScale={(e) => handleScale((e.detail as any).scale)}
          style={{ width: `${contentSize.width}px`, height: `${contentSize.height}px` }}
        >
          {/* 格网背景层 */}
          <View className="grid-layer" />

          {/* 气泡层：头像与话题两类 */}
          {bubbles.map((b) => {
            const style = { left: `${b.x}px`, top: `${b.y}px` }
            if (b.type === 'user') {
              return (
                <View className="bubble bubble-user" key={b.id} style={style}>
                  <View className="bubble-avatar" />
                  <View className="bubble-texts">
                    <Text className="bubble-name">{b.nickname}</Text>
                    <Text className="bubble-sub">{b.mood} · {b.distanceText}</Text>
                  </View>
                </View>
              )
            }
            return (
              <View className="bubble bubble-topic" key={b.id} style={style}>
                <View className="topic-dot" />
                <View className="bubble-texts">
                  <Text className="topic-name">{b.topicName}</Text>
                  <Text className="topic-sub">活跃度 {b.activeCount} · 海报 {b.posterCount}</Text>
                </View>
              </View>
            )
          })}

          {/* 低端机提示或交互说明 */}
          <View className="hint">
            <Text>拖动平移，双指缩放；坐标为模糊并含随机微偏移</Text>
          </View>
        </MovableView>
      </MovableArea>
    </View>
  )
}
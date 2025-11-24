import React from 'react'
import { View, MovableArea, MovableView, Text } from '@tarojs/components'
import useWallMapViewModel from '../hooks/useWallMapViewModel'
import './WallMapView.scss'
import DrawerCard from '@/components/DrawerCard'

// 视图组件：二维格网地图与气泡渲染
export default function WallMapView() {
  const {
    viewport,
    contentSize,
    zoom,
    renderItems,
    handleScale,
    handleClusterTap,
    reduceMotion,
    drawerOpen,
    drawerState,
    drawerData,
    setDrawerState,
    openDrawer,
    closeDrawer,
  } = useWallMapViewModel()

  return (
    <View className="wall-map-container">
      {/* MovableArea 提供可平移缩放的区域 */}
      <MovableArea className="map-area" style={{ width: `${viewport.width}px`, height: `${viewport.height - 100}px` }}>
        <MovableView
          className="map-content"
          direction={drawerOpen ? 'none' : 'all'}
          inertia={!drawerOpen}
          scale={!drawerOpen}
          scaleMin={0.6}
          scaleMax={2}
          scaleValue={zoom}
          onScale={(e) => handleScale((e.detail as any).scale)}
          style={{ width: `${contentSize.width}px`, height: `${contentSize.height}px` }}
          disabled={drawerOpen}
          onClick={() => {
            if (drawerOpen) closeDrawer()
          }}
        >
          {/* 格网背景层 */}
          <View className="grid-layer" />

          {/* 气泡层：头像与话题两类，支持聚合芯片 */}
          {renderItems.map((b) => {
            const style = { left: `${b.x}px`, top: `${b.y}px` }
            if ((b as any).type === 'cluster') {
              return (
                <View
                  className={`cluster-chip ${reduceMotion ? 'reduce' : ''}`}
                  key={(b as any).id}
                  style={style}
                  onClick={(e) => {
                    e.stopPropagation()
                    handleClusterTap()
                  }}
                >
                  <Text className="cluster-count">{(b as any).count}</Text>
                </View>
              )
            }
            const item: any = b
            if (item.type === 'user') {
              return (
                <View
                  className={`bubble bubble-user ${reduceMotion ? 'reduce' : ''}`}
                  key={item.id}
                  style={style}
                  onClick={(e) => {
                    e.stopPropagation()
                    openDrawer(item)
                  }}
                >
                  <View className="bubble-avatar" />
                  <View className="bubble-texts">
                    <Text className="bubble-name">{item.nickname}</Text>
                    <Text className="bubble-sub">{item.mood} · {item.distanceText}</Text>
                  </View>
                </View>
              )
            }
            return (
              <View
                className={`bubble bubble-topic ${reduceMotion ? 'reduce' : ''}`}
                key={item.id}
                style={style}
                onClick={(e) => {
                  e.stopPropagation()
                  openDrawer(item)
                }}
              >
                <View className="topic-dot" />
                <View className="bubble-texts">
                  <Text className="topic-name">{item.topicName}</Text>
                  <Text className="topic-sub">活跃度 {item.activeCount} · 墙纸  {item.posterCount}</Text>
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
      <DrawerCard
        open={drawerOpen}
        state={drawerState}
        data={drawerData as any}
        reduceMotion={reduceMotion}
        onStateChange={setDrawerState}
        onClose={closeDrawer}
      />
    </View>
  )
}
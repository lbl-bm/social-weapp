import React from 'react'
import { View, MovableArea, MovableView, Text } from '@tarojs/components'
import useWallMapViewModel from '../hooks/useWallMapViewModel'
import './WallMapView.scss'
import DrawerContainer from '@/components/WaterfallDrawer/DrawerContainer'
import UserBubbleCard from '@/components/WaterfallDrawer/UserBubbleCard'
import TopicBubbleCard from '@/components/WaterfallDrawer/TopicBubbleCard'
import WallMapBubbleLayer from './WallMapBubbleLayer'
import MapBackdrop from './MapBackdrop'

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
    locationGranted,
    requestLocationPermission,
    openSystemLocationSettings,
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
          <MapBackdrop width={contentSize.width} height={contentSize.height} />
          <View className="grid-layer" />

          <WallMapBubbleLayer
            items={renderItems}
            reduceMotion={reduceMotion}
            onClusterTap={handleClusterTap}
            onSelectBubble={openDrawer}
          />

          {/* 低端机提示或交互说明 */}
          <View className="hint">
            <Text>拖动平移，双指缩放；坐标为模糊并含随机微偏移</Text>
          </View>

        </MovableView>
      </MovableArea>
      {locationGranted === false && (
        <View className="location-overlay">
          <Text className="location-overlay-title">需要定位权限</Text>
          <Text className="location-overlay-desc">心墙地图依赖实时定位以展示附近气泡，请授权定位后继续使用。</Text>
          <View className="location-overlay-actions">
            <View className="location-btn secondary" onClick={openSystemLocationSettings}><Text>前往设置</Text></View>
            <View className="location-btn" onClick={requestLocationPermission}><Text>立即授权</Text></View>
          </View>
        </View>
      )}
      <DrawerContainer
        open={drawerOpen}
        state={drawerState}
        reduceMotion={reduceMotion}
        onStateChange={setDrawerState}
        onClose={closeDrawer}
      >
        {drawerData?.bubbleType === 'user' && (
          <UserBubbleCard data={drawerData} />
        )}
        {drawerData?.bubbleType === 'topic' && (
          <TopicBubbleCard data={drawerData} />
        )}
      </DrawerContainer>
    </View>
  )
}
import { USE_MOCK } from '@/config/featureFlags'
import React from 'react'
import { View, MovableArea, MovableView, Text } from '@tarojs/components'
import useWallMapViewModel from '../hooks/useWallMapViewModel'
import './WallMapView.scss'
import DrawerContainer from '@/components/DrawerContainer'
import UserBubbleCard from '../components/UserBubbleCard'
import TopicBubbleCard from '../components/TopicBubbleCard'
import WallMapBubbleLayer from './WallMapBubbleLayer'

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
    locationError,
    requestLocationPermission,
    openSystemLocationSettings,
    retryLocation,
    handleCofit,
  } = useWallMapViewModel()

  const locationOverlay = (() => {
    if (locationGranted !== false) return null
    if (locationError === 'unavailable') {
      return {
        title: '定位服务未开启',
        desc: '请在系统设置中开启定位服务后重试，以便展示附近气泡。',
        primaryText: '重试定位',
        primaryAction: retryLocation,
        secondaryText: '前往设置',
        secondaryAction: openSystemLocationSettings,
      }
    }
    if (locationError === 'failed') {
      return {
        title: '定位失败',
        desc: '请检查网络与系统定位设置，或稍后重试。',
        primaryText: '重试定位',
        primaryAction: retryLocation,
        secondaryText: '前往设置',
        secondaryAction: openSystemLocationSettings,
      }
    }
    return {
      title: '需要定位权限',
      desc: '心墙地图依赖实时定位以展示附近气泡，请授权定位后继续使用。',
      primaryText: '立即授权',
      primaryAction: requestLocationPermission,
      secondaryText: '前往设置',
      secondaryAction: openSystemLocationSettings,
    }
  })()

  return (
    <View className="wall-map-container">
      {/* 抽屉打开时的遮罩层 */}
      {drawerOpen && (
        <View 
          className="map-drawer-mask" 
          onClick={closeDrawer}
          catchMove
        />
      )}
      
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
        >
          <View className="grid-layer" />

          <WallMapBubbleLayer
            items={renderItems}
            reduceMotion={reduceMotion}
            onClusterTap={handleClusterTap}
            onSelectBubble={openDrawer}
          />

          {/* 低端机提示或交互说明 */}
          <View className="hint">
            <Text>{USE_MOCK ? '拖动地图，点开附近的动态' : '拖动平移，双指缩放；坐标为模糊并含随机微偏移'}</Text>
          </View>

        </MovableView>
      </MovableArea>
      {locationOverlay && (
        <View className="location-overlay">
          <Text className="location-overlay-title">{locationOverlay.title}</Text>
          <Text className="location-overlay-desc">{locationOverlay.desc}</Text>
          <View className="location-overlay-actions">
            <View className="location-btn secondary" onClick={locationOverlay.secondaryAction}><Text>{locationOverlay.secondaryText}</Text></View>
            <View className="location-btn" onClick={locationOverlay.primaryAction}><Text>{locationOverlay.primaryText}</Text></View>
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
          <UserBubbleCard data={drawerData} onCofit={handleCofit} />
        )}
        {drawerData?.bubbleType === 'topic' && (
          <TopicBubbleCard data={drawerData} onCofit={handleCofit} />
        )}
      </DrawerContainer>
    </View>
  )
}
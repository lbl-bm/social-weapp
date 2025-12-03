import React, { useEffect, useState } from 'react'
import { View } from '@tarojs/components'
import { fetchBackdropBlocks } from '../services/WallMapService'
import type { BackdropBlock } from '../types'

type Props = {
  width: number
  height: number
}

export default function MapBackdrop({ width, height }: Props) {
  const [blocks, setBlocks] = useState<BackdropBlock[]>([])
  useEffect(() => {
    let live = true
    fetchBackdropBlocks({ width, height }).then((list) => { if (live) setBlocks(list) })
    return () => { live = false }
  }, [width, height])

  return (
    <View className="map-backdrop" style={{ width: `${width}px`, height: `${height}px` }}>
      {blocks.map((b) => (
        <View
          key={b.id}
          className="map-block"
          style={{ left: `${b.left}px`, top: `${b.top}px`, width: `${b.width}px`, height: `${b.height}px` }}
        />
      ))}
      <View className="map-river" />
    </View>
  )
}

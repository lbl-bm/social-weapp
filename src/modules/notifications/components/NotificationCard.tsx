import React from 'react'
import { View, Text, Image } from '@tarojs/components'
import type { NotificationItem } from '../types'

type Props = {
  item: NotificationItem
}

export const NotificationCard: React.FC<Props> = ({ item }) => {
  return (
    <View className="item">
      {!!item.alt && <View className="dot alt" />}
      {!item.alt && <View className="dot" />}
      {item.avatar ? <Image className={item.alt ? 'avatar alt' : 'avatar'} src={item.avatar} mode="aspectFill" /> : <View className={item.alt ? 'avatar alt' : 'avatar'} />}
      <View className="content">
        <View className="line">
          <Text className="strong">{item.user}</Text>
          <Text className="muted"> {item.timeText}</Text>
        </View>
        <View className="line muted"><Text>{item.actionText}</Text></View>
        {!!item.quoteText && <View className={item.alt ? 'quote muted' : 'quote'}><Text>{item.quoteText}</Text></View>}
      </View>
      {!!item.thumb && (
        <Image className={item.alt ? 'thumb alt' : 'thumb'} src={item.thumb} mode="aspectFill" />
      )}
      {!item.thumb && (
        <View className="ghost"><Text>Button</Text></View>
      )}
    </View>
  )
}

import React, { useState } from 'react'
import { Button, Image, Text, View } from '@tarojs/components'
import type { Post } from './posts'
import fold from '@/assets/wall/fold.svg'
import ripple from '@/assets/wall/ripple.svg'
import search from '@/assets/wall/search.svg'
import save from '@/assets/wall/save.svg'
import heart from '@/assets/wall/heart.svg'
import chat from '@/assets/wall/chat.svg'
import arrow from '@/assets/wall/arrow.svg'
import pin from '@/assets/wall/pin.svg'
import back from '@/assets/wall/back.svg'
import plus from '@/assets/wall/plus.svg'
import close from '@/assets/wall/close.svg'
import grid from '@/assets/wall/grid.svg'
import user from '@/assets/wall/user.svg'
import brand from '@/assets/wall/brand.svg'

const icons = {
  search,
  save,
  heart,
  chat,
  arrow,
  pin,
  back,
  plus,
  close,
  grid,
  user,
  brand,
}
export function Icon({ name }: { name: keyof typeof icons }) {
  return <Image className="hw-icon" src={icons[name]} mode="aspectFit" />
}
export function Art({ post }: { post: Post }) {
  return (
    <View className="hw-art">
      <Image
        className="hw-vector"
        src={post.art === 'ripple' ? ripple : fold}
        mode="aspectFill"
        aria-label={post.title + '，黑白线条墙纸'}
      />
    </View>
  )
}
export function Avatar({ name }: { name: string }) {
  return (
    <View className="hw-avatar">
      <Text>{name.slice(0, 1)}</Text>
    </View>
  )
}
export function Segments({
  options,
  value,
  onChange,
}: {
  options: readonly string[]
  value: string
  onChange: (s: string) => void
}) {
  const [hovered, setHovered] = useState(-1)
  const handlers =
    process.env.TARO_ENV === 'h5' ? { onMouseLeave: () => setHovered(-1) } : {}
  return (
    <View className="hw-segments" {...handlers}>
      <View className="hw-track">
        {hovered >= 0 && hovered !== options.indexOf(value) && (
          <View
            className="hw-hover"
            style={{
              width: 100 / options.length + '%',
              transform: 'translateX(' + hovered * 100 + '%)',
            }}
          />
        )}
        <View
          className="hw-slider"
          style={{
            width: 100 / options.length + '%',
            transform: 'translateX(' + options.indexOf(value) * 100 + '%)',
          }}
        />
      </View>
      {options.map((item, i) => (
        <Button
          key={item}
          className={'hw-segment' + (item === value ? ' active' : '')}
          aria-pressed={item === value}
          {...(process.env.TARO_ENV === 'h5'
            ? { onMouseEnter: () => setHovered(i) }
            : {})}
          onClick={() => onChange(item)}
        >
          {item}
        </Button>
      ))}
    </View>
  )
}
export function PostBody({ post }: { post: Post }) {
  return (
    <View className="hw-post-body">
      <Text className="hw-post-title">{post.title}</Text>
      {post.body && <Text className="hw-body-text">{post.body}</Text>}
      {post.art && <Art post={post} />}
      {post.tasks && (
        <View className="hw-tasks">
          {post.tasks.map((task, i) => (
            <View
              className={'hw-task' + (post.checked?.includes(i) ? ' done' : '')}
              key={task}
            >
              <Text className="hw-check">
                {post.checked?.includes(i) ? '✓' : ''}
              </Text>
              <Text>{task}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  )
}

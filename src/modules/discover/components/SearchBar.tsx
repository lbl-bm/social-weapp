import React from 'react'
import { View, Text, Input, Picker } from '@tarojs/components'

type Props = {
  q: string
  date: string
  scope: 'topic' | 'todolist' | 'poster' | 'profile_summary' | 'campaign' | 'all'
  onQueryChange: (v: string) => void
  onSubmit: () => void
  onClear: () => void
  onScopeSelect: (s: 'topic' | 'todolist' | 'poster' | 'profile_summary' | 'campaign' | 'all') => void
  onDatePick: (ds: string) => void
}

export const SearchBar: React.FC<Props> = ({ q, date, scope, onQueryChange, onSubmit, onClear, onScopeSelect, onDatePick }) => {
  const chips = [
    { key: 'all', label: '全部' },
    { key: 'topic', label: '话题' },
    { key: 'todolist', label: 'todolist' },
    { key: 'poster', label: '墙纸' },
    { key: 'profile_summary', label: '画像卡片' },
    { key: 'campaign', label: '运营活动' },
  ] as const

  return (
    <View className="search-section">
      <View className="search-bar">
        <Picker mode="date" value={date} onChange={(e) => onDatePick(e.detail.value)}>
          <View className="date-capsule">
            <Text className="date-text">{date}</Text>
          </View>
        </Picker>
        <Input
          className="search-input"
          value={q}
          placeholder="搜索心墙内容"
          placeholderStyle="color:#cccccc"
          onInput={(e) => onQueryChange(e.detail.value)}
          onConfirm={onSubmit}
        />
        {q ? (
          <View className="clear-btn" onClick={onClear}><Text>清除</Text></View>
        ) : null}
      </View>
      <View className="chips">
        {chips.map((c) => (
          <View
            key={c.key}
            className={scope === c.key ? 'chip active' : 'chip'}
            onClick={() => onScopeSelect(c.key)}
          >
            <Text>{c.label}</Text>
          </View>
        ))}
      </View>
    </View>
  )
}

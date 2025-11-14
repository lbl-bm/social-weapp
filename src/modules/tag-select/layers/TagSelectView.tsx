import React from 'react'
import { View, Text, Button, Slider } from '@tarojs/components'
import './TagSelectView.scss'

type Props = {
  loading: boolean
  categories: string[]
  allTags: { id: string; name: string; category: string }[]
  activeCategory: string
  filteredTags: { id: string; name: string; category: string }[]
  selected: Record<string, number>
  handleToggleTag: (id: string) => void
  handleChangeWeight: (id: string, weight: number) => void
  handleSelectCategory: (cat: string) => void
  handleSave: () => void
}

export default function TagSelectView({
  loading,
  categories,
  activeCategory,
  filteredTags,
  selected,
  handleToggleTag,
  handleChangeWeight,
  handleSelectCategory,
  handleSave,
}: Props) {
  return (
    <View className="tag-select-container">
      <View className="header">
        <Text className="header-title">兴趣标签</Text>
        <Text className="header-subtitle">选择标签并设置权重</Text>
      </View>

      {loading ? (
        <View className="loading">加载中...</View>
      ) : (
        <View className="content">
          <View className="chips">
            {categories.map((cat) => (
              <View
                key={cat}
                className={cat === activeCategory ? 'chip active' : 'chip'}
                onClick={() => handleSelectCategory(cat)}
              >
                <Text>{cat}</Text>
              </View>
            ))}
          </View>

          <View className="tag-grid">
            {filteredTags.map(tag => {
              const active = tag.id in selected
              const weight = selected[tag.id] || 0
              return (
                <View 
                  key={tag.id} 
                  className={active ? 'tag-chip active' : 'tag-chip'} 
                  onClick={() => handleToggleTag(tag.id)}
                >
                  <Text className="tag-chip-name">{tag.name}</Text>
                  {active && (
                    <View className="weight-row">
                      <Text className="weight-label">权重: {weight}</Text>
                      <Slider
                        min={0}
                        max={100}
                        step={1}
                        showValue={false}
                        value={weight}
                        onChange={(e) => {
                          const val = (e.detail as any).value as number
                          handleChangeWeight(tag.id, val)
                        }}
                      />
                    </View>
                  )}
                </View>
              )
            })}
          </View>
        </View>
      )}

      <View className="footer">
        <Button className="save-btn" onClick={handleSave}>保存</Button>
      </View>
    </View>
  )
}
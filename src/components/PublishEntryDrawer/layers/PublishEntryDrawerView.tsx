/**
 * PublishEntryDrawerView - 发布入口抽屉主视图
 */
import React from 'react'
import { View } from '@tarojs/components'
import type { PublishEntryDrawerViewModel } from '../types'
import type { DrawerState, PublishScope } from '../types'
import EntryView from '../components/EntryView'
import PosterEdit from '../PosterEdit'
import MoodEdit from '../MoodEdit'
import '../index.scss'

type PublishEntryDrawerViewProps = PublishEntryDrawerViewModel & {
  state: DrawerState
  reduceMotion: boolean
  onClose: () => void
}

export default function PublishEntryDrawerView({
  renderCard,
  animOpen,
  maskOpacity,
  step,
  posterForm,
  moodForm,
  durationRange,
  state,
  reduceMotion,
  goToPoster,
  goToMood,
  goToEntry,
  updatePosterTitle,
  updatePosterText,
  updatePosterScope,
  chooseImage,
  togglePosterLocation,
  updateMoodTitle,
  updateMoodText,
  updateMoodScope,
  toggleMoodLocation,
  changeDuration,
  submitPoster,
  submitMood,
  handleTouchStart,
  handleTouchEnd,
  onClose,
}: PublishEntryDrawerViewProps) {
  return (
    <>
      {renderCard && (
        <>
          <View 
            className="ped-mask" 
            style={{ opacity: maskOpacity, pointerEvents: animOpen ? 'auto' : 'none' }} 
            onClick={onClose} 
          />
          <View
            className={`ped-card ${animOpen ? 'open' : ''} state-${state} ${reduceMotion ? 'reduce' : ''}`}
          >
            <View className="ped-handle" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} />
            <View className="ped-content">
              {step === 'entry' && (
                <EntryView
                  onSelectPoster={goToPoster}
                  onSelectMood={goToMood}
                />
              )}

              {step === 'poster' && (
                <PosterEdit
                  form={posterForm}
                  onTitleChange={updatePosterTitle}
                  onTextChange={updatePosterText}
                  onChooseImage={chooseImage}
                  onToggleLocation={togglePosterLocation}
                  onSelectScope={updatePosterScope}
                  onBack={goToEntry}
                  onSubmit={submitPoster}
                />
              )}

              {step === 'mood' && (
                <MoodEdit
                  form={moodForm}
                  durationRange={durationRange}
                  onTitleChange={updateMoodTitle}
                  onTextChange={updateMoodText}
                  onToggleLocation={toggleMoodLocation}
                  onChangeDuration={changeDuration}
                  onSelectScope={updateMoodScope}
                  onBack={goToEntry}
                  onSubmit={submitMood}
                />
              )}
            </View>
          </View>
        </>
      )}
    </>
  )
}

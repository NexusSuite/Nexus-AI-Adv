import React from 'react'
import { useGlobalShortcuts } from './useGlobalShortcuts'
import { DesignFeedbackModule } from '../modules/comments'

export function DesignFeedbackSystem() {
  useGlobalShortcuts()

  return (
    <React.Fragment>
      <DesignFeedbackModule />
    </React.Fragment>
  )
}

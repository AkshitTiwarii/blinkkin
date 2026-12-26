'use client'
import { createElement } from 'react'
import { Avatar, AvatarGroup } from '../react.mjs'
export function FeedbackAvatar(props) {
  return createElement(Avatar, { ...props, collection: 'Feedback' })
}
export function FeedbackAvatarGroup(props) {
  return createElement(AvatarGroup, { ...props, collection: 'Feedback' })
}

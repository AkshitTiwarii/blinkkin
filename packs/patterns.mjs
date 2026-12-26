'use client'
import { createElement } from 'react'
import { Avatar, AvatarGroup } from '../react.mjs'
export function PatternsAvatar(props) {
  return createElement(Avatar, { ...props, collection: 'Patterns' })
}
export function PatternsAvatarGroup(props) {
  return createElement(AvatarGroup, { ...props, collection: 'Patterns' })
}

'use client'
import { createElement } from 'react'
import { Avatar, AvatarGroup } from '../react.mjs'
export function SoundAvatar(props) {
  return createElement(Avatar, { ...props, collection: 'Sound' })
}
export function SoundAvatarGroup(props) {
  return createElement(AvatarGroup, { ...props, collection: 'Sound' })
}

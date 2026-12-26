'use client'
import { createElement } from 'react'
import { Avatar, AvatarGroup } from '../react.mjs'
export function BitmapsAvatar(props) {
  return createElement(Avatar, { ...props, collection: 'Bitmaps' })
}
export function BitmapsAvatarGroup(props) {
  return createElement(AvatarGroup, { ...props, collection: 'Bitmaps' })
}

'use client'
import { createElement } from 'react'
import { Avatar, AvatarGroup } from '../react.mjs'
export function ReactionsAvatar(props) {
  return createElement(Avatar, { ...props, collection: 'Reactions' })
}
export function ReactionsAvatarGroup(props) {
  return createElement(AvatarGroup, { ...props, collection: 'Reactions' })
}

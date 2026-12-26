'use client'
import { createElement } from 'react'
import { Avatar, AvatarGroup } from '../react.mjs'
export function TypeAvatar(props) {
  return createElement(Avatar, { ...props, collection: 'Type' })
}
export function TypeAvatarGroup(props) {
  return createElement(AvatarGroup, { ...props, collection: 'Type' })
}

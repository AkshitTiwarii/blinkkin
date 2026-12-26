'use client'
import { createElement } from 'react'
import { Avatar, AvatarGroup } from '../react.mjs'
export function StudioAvatar(props) {
  return createElement(Avatar, { ...props, collection: 'Studio' })
}
export function StudioAvatarGroup(props) {
  return createElement(AvatarGroup, { ...props, collection: 'Studio' })
}

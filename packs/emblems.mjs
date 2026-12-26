'use client'
import { createElement } from 'react'
import { Avatar, AvatarGroup } from '../react.mjs'
export function EmblemsAvatar(props) {
  return createElement(Avatar, { ...props, collection: 'Emblems' })
}
export function EmblemsAvatarGroup(props) {
  return createElement(AvatarGroup, { ...props, collection: 'Emblems' })
}

'use client'
import { createElement } from 'react'
import { Avatar, AvatarGroup } from '../react.mjs'
export function KeycapsAvatar(props) {
  return createElement(Avatar, { ...props, collection: 'Keycaps' })
}
export function KeycapsAvatarGroup(props) {
  return createElement(AvatarGroup, { ...props, collection: 'Keycaps' })
}

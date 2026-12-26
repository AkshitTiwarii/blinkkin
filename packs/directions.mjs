'use client'
import { createElement } from 'react'
import { Avatar, AvatarGroup } from '../react.mjs'
export function DirectionsAvatar(props) {
  return createElement(Avatar, { ...props, collection: 'Directions' })
}
export function DirectionsAvatarGroup(props) {
  return createElement(AvatarGroup, { ...props, collection: 'Directions' })
}

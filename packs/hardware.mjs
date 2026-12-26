'use client'
import { createElement } from 'react'
import { Avatar, AvatarGroup } from '../react.mjs'
export function HardwareAvatar(props) {
  return createElement(Avatar, { ...props, collection: 'Hardware' })
}
export function HardwareAvatarGroup(props) {
  return createElement(AvatarGroup, { ...props, collection: 'Hardware' })
}

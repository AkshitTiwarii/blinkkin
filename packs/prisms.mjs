'use client'
import { createElement } from 'react'
import { Avatar, AvatarGroup } from '../react.mjs'
export function PrismsAvatar(props) {
  return createElement(Avatar, { ...props, collection: 'Prisms' })
}
export function PrismsAvatarGroup(props) {
  return createElement(AvatarGroup, { ...props, collection: 'Prisms' })
}

'use client'
import { createElement } from 'react'
import { Avatar, AvatarGroup } from '../react.mjs'
export function IdentityAvatar(props) {
  return createElement(Avatar, { ...props, collection: 'Identity' })
}
export function IdentityAvatarGroup(props) {
  return createElement(AvatarGroup, { ...props, collection: 'Identity' })
}

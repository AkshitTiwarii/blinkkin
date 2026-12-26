'use client'
import { createElement } from 'react'
import { Avatar, AvatarGroup } from '../react.mjs'
export function ActionsAvatar(props) {
  return createElement(Avatar, { ...props, collection: 'Actions' })
}
export function ActionsAvatarGroup(props) {
  return createElement(AvatarGroup, { ...props, collection: 'Actions' })
}

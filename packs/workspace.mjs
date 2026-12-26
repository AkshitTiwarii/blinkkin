'use client'
import { createElement } from 'react'
import { Avatar, AvatarGroup } from '../react.mjs'
export function WorkspaceAvatar(props) {
  return createElement(Avatar, { ...props, collection: 'Workspace' })
}
export function WorkspaceAvatarGroup(props) {
  return createElement(AvatarGroup, { ...props, collection: 'Workspace' })
}

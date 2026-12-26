'use client'
import { createElement } from 'react'
import { Avatar, AvatarGroup } from '../react.mjs'
export function ModulesAvatar(props) {
  return createElement(Avatar, { ...props, collection: 'Modules' })
}
export function ModulesAvatarGroup(props) {
  return createElement(AvatarGroup, { ...props, collection: 'Modules' })
}

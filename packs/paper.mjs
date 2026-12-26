'use client'
import { createElement } from 'react'
import { Avatar, AvatarGroup } from '../react.mjs'
export function PaperAvatar(props) {
  return createElement(Avatar, { ...props, collection: 'Paper' })
}
export function PaperAvatarGroup(props) {
  return createElement(AvatarGroup, { ...props, collection: 'Paper' })
}

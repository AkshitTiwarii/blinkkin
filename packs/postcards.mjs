'use client'
import { createElement } from 'react'
import { Avatar, AvatarGroup } from '../react.mjs'
export function PostcardsAvatar(props) {
  return createElement(Avatar, { ...props, collection: 'Postcards' })
}
export function PostcardsAvatarGroup(props) {
  return createElement(AvatarGroup, { ...props, collection: 'Postcards' })
}

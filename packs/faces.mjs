'use client'
import { createElement } from 'react'
import { Avatar, AvatarGroup } from '../react.mjs'
export function FacesAvatar(props) {
  return createElement(Avatar, { ...props, collection: 'Faces' })
}
export function FacesAvatarGroup(props) {
  return createElement(AvatarGroup, { ...props, collection: 'Faces' })
}

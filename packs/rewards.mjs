'use client'
import { createElement } from 'react'
import { Avatar, AvatarGroup } from '../react.mjs'
export function RewardsAvatar(props) {
  return createElement(Avatar, { ...props, collection: 'Rewards' })
}
export function RewardsAvatarGroup(props) {
  return createElement(AvatarGroup, { ...props, collection: 'Rewards' })
}

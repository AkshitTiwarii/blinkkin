import type { ReactElement } from 'react'
import type { AvatarProps, AvatarGroupProps } from '../react.mjs'
export type ActionsAvatarProps = Omit<AvatarProps, 'collection' | 'avatar'> & { avatar?: "Ping" | "Aside" | "Relay" | "Keep" | "Cheer" }
export declare function ActionsAvatar(props: ActionsAvatarProps): ReactElement
export declare function ActionsAvatarGroup(props: Omit<AvatarGroupProps, 'collection'>): ReactElement

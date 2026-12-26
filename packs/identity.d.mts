import type { ReactElement } from 'react'
import type { AvatarProps, AvatarGroupProps } from '../react.mjs'
export type IdentityAvatarProps = Omit<AvatarProps, 'collection' | 'avatar'> & { avatar?: "Pivot" | "Ribbon" | "Tandem" | "Echo" | "Facet" }
export declare function IdentityAvatar(props: IdentityAvatarProps): ReactElement
export declare function IdentityAvatarGroup(props: Omit<AvatarGroupProps, 'collection'>): ReactElement

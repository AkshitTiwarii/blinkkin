import type { ReactElement } from 'react'
import type { AvatarProps, AvatarGroupProps } from '../react.mjs'
export type EmblemsAvatarProps = Omit<AvatarProps, 'collection' | 'avatar'> & { avatar?: "Iris" | "Orbit" | "Plex" | "Spool" | "Grid" | "Fuse" | "Knot" | "Prism" | "Ripple" | "Twist" | "Plume" | "Mosaic" | "Vault" | "Crest" | "Bloom" }
export declare function EmblemsAvatar(props: EmblemsAvatarProps): ReactElement
export declare function EmblemsAvatarGroup(props: Omit<AvatarGroupProps, 'collection'>): ReactElement

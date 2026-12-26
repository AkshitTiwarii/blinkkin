import type { ReactElement } from 'react'
import type { AvatarProps, AvatarGroupProps } from '../react.mjs'
export type FacesAvatarProps = Omit<AvatarProps, 'collection' | 'avatar'> & { avatar?: "Muse" | "Page" | "Pilot" | "Vibe" | "Noon" | "Pixel" | "Nova" | "Lux" | "Pace" | "Mira" | "Rue" | "Lark" | "Tess" | "Ivy" | "Neo" }
export declare function FacesAvatar(props: FacesAvatarProps): ReactElement
export declare function FacesAvatarGroup(props: Omit<AvatarGroupProps, 'collection'>): ReactElement

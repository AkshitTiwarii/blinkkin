import type { ReactElement } from 'react'
import type { AvatarProps, AvatarGroupProps } from '../react.mjs'
export type BitmapsAvatarProps = Omit<AvatarProps, 'collection' | 'avatar'> & { avatar?: "Byte" | "Wizard" | "Quest" | "Bop" | "Shade" | "King" | "Hood" | "Coder" | "Ranger" | "Brush" | "Gamer" | "Trek" | "Junior" | "Chief" | "Cloud" | "Sail" | "Glitch" | "Latch" | "Bento" | "Comet" }
export declare function BitmapsAvatar(props: BitmapsAvatarProps): ReactElement
export declare function BitmapsAvatarGroup(props: Omit<AvatarGroupProps, 'collection'>): ReactElement

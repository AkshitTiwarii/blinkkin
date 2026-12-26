import type { ReactElement } from 'react'
import type { AvatarProps, AvatarGroupProps } from '../react.mjs'
export type SoundAvatarProps = Omit<AvatarProps, 'collection' | 'avatar'> & { avatar?: "Hush" | "Loop" | "Groove" | "Booth" | "Beat" | "Amp" | "Solo" | "Reel" | "Fader" | "Take" | "Keys" | "Crate" | "Wave" | "Cue" | "Broadcast" }
export declare function SoundAvatar(props: SoundAvatarProps): ReactElement
export declare function SoundAvatarGroup(props: Omit<AvatarGroupProps, 'collection'>): ReactElement

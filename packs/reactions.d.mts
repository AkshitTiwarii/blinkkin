import type { ReactElement } from 'react'
import type { AvatarProps, AvatarGroupProps } from '../react.mjs'
export type ReactionsAvatarProps = Omit<AvatarProps, 'collection' | 'avatar'> & { avatar?: "Hello" | "Glee" | "Hmm" | "Blush" | "Wow" | "Phew" | "Ouch" | "Quirk" | "Sleepy" | "Hooray" | "Chill" | "Doubt" | "Gasp" | "Lucky" | "Flushed" | "Focus" | "Cheers" | "Giggle" | "Mellow" | "Puzzled" }
export declare function ReactionsAvatar(props: ReactionsAvatarProps): ReactElement
export declare function ReactionsAvatarGroup(props: Omit<AvatarGroupProps, 'collection'>): ReactElement

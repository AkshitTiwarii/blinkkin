import type { ReactElement } from 'react'
import type { AvatarProps, AvatarGroupProps } from '../react.mjs'
export type FeedbackAvatarProps = Omit<AvatarProps, 'collection' | 'avatar'> & { avatar?: "Tempo" | "Scout" | "Bravo" | "Drift" | "Detour" }
export declare function FeedbackAvatar(props: FeedbackAvatarProps): ReactElement
export declare function FeedbackAvatarGroup(props: Omit<AvatarGroupProps, 'collection'>): ReactElement

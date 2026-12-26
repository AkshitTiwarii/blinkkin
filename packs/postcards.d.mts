import type { ReactElement } from 'react'
import type { AvatarProps, AvatarGroupProps } from '../react.mjs'
export type PostcardsAvatarProps = Omit<AvatarProps, 'collection' | 'avatar'> & { avatar?: "Beaconhill" | "Summit" | "Mirage" | "Fjord" | "Metro" | "Oasis" | "Liftoff" | "Tundra" | "Mesa" | "Crossing" | "Breeze" | "Haven" | "BlueMoon" | "Highlands" | "Sundown" }
export declare function PostcardsAvatar(props: PostcardsAvatarProps): ReactElement
export declare function PostcardsAvatarGroup(props: Omit<AvatarGroupProps, 'collection'>): ReactElement

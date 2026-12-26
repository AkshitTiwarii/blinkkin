import type { ReactElement } from 'react'
import type { AvatarProps, AvatarGroupProps } from '../react.mjs'
export type DirectionsAvatarProps = Omit<AvatarProps, 'collection' | 'avatar'> & { avatar?: "North" | "Route" | "Marker" | "Home" | "Portal" | "Turn" | "Rise" | "Fetch" | "Fork" | "Flag" | "Globe" | "Sweep" | "Ladder" | "Bridge" | "Exit" }
export declare function DirectionsAvatar(props: DirectionsAvatarProps): ReactElement
export declare function DirectionsAvatarGroup(props: Omit<AvatarGroupProps, 'collection'>): ReactElement

import type { ReactElement } from 'react'
import type { AvatarProps, AvatarGroupProps } from '../react.mjs'
export type HardwareAvatarProps = Omit<AvatarProps, 'collection' | 'avatar'> & { avatar?: "Dotcom" | "Pocket" | "Arcade" | "Click" | "Shift" | "Cache" | "Chip" | "Cable" | "Beam" | "Battery" | "Rack" | "Lens" | "Print" | "Pad" | "Signal" }
export declare function HardwareAvatar(props: HardwareAvatarProps): ReactElement
export declare function HardwareAvatarGroup(props: Omit<AvatarGroupProps, 'collection'>): ReactElement

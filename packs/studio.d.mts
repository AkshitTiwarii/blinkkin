import type { ReactElement } from 'react'
import type { AvatarProps, AvatarGroupProps } from '../react.mjs'
export type StudioAvatarProps = Omit<AvatarProps, 'collection' | 'avatar'> & { avatar?: "Nib" | "Roller" | "Vector" | "Swatch" | "Crop" | "Frame" | "Measure" | "Chisel" | "Pinch" | "Flash" | "Curve" | "Mist" | "Cut" | "Wash" | "Loom" }
export declare function StudioAvatar(props: StudioAvatarProps): ReactElement
export declare function StudioAvatarGroup(props: Omit<AvatarGroupProps, 'collection'>): ReactElement

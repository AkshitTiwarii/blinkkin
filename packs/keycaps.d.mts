import type { ReactElement } from 'react'
import type { AvatarProps, AvatarGroupProps } from '../react.mjs'
export type KeycapsAvatarProps = Omit<AvatarProps, 'collection' | 'avatar'> & { avatar?: "Command" | "Return" | "Eject" | "ShiftKey" | "Spacebar" | "Tabulate" | "Escape" | "Option" | "Erase" | "Caps" | "Hotkey" | "Unmute" | "Rewind" | "Capture" | "Compose" }
export declare function KeycapsAvatar(props: KeycapsAvatarProps): ReactElement
export declare function KeycapsAvatarGroup(props: Omit<AvatarGroupProps, 'collection'>): ReactElement

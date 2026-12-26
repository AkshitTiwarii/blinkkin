import type { ReactElement } from 'react'
import type { AvatarProps, AvatarGroupProps } from '../react.mjs'
export type ModulesAvatarProps = Omit<AvatarProps, 'collection' | 'avatar'> & { avatar?: "Shell" | "Volt" | "Duet" | "Ticker" | "Meter" | "Codec" | "Bot" | "Core" | "Router" | "Modem" | "Badge" | "Deck" | "Dial" | "Switch" | "Drive" | "Inbox" | "Patch" | "Pointer" | "Channel" | "Dock" }
export declare function ModulesAvatar(props: ModulesAvatarProps): ReactElement
export declare function ModulesAvatarGroup(props: Omit<AvatarGroupProps, 'collection'>): ReactElement

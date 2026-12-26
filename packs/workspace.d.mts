import type { ReactElement } from 'react'
import type { AvatarProps, AvatarGroupProps } from '../react.mjs'
export type WorkspaceAvatarProps = Omit<AvatarProps, 'collection' | 'avatar'> & { avatar?: "Branch" | "Terminal" | "Braces" | "Beacon" | "Database" | "Timer" | "Shield" | "Key" | "Lock" | "Tools" | "Cube" | "Link" | "Chart" | "Ticket" | "Compass" | "Wallet" | "Bell" | "Filter" | "Bin" | "Mug" }
export declare function WorkspaceAvatar(props: WorkspaceAvatarProps): ReactElement
export declare function WorkspaceAvatarGroup(props: Omit<AvatarGroupProps, 'collection'>): ReactElement

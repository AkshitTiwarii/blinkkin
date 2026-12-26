import type { ReactElement } from 'react'
import type { AvatarProps, AvatarGroupProps } from '../react.mjs'
export type TypeAvatarProps = Omit<AvatarProps, 'collection' | 'avatar'> & { avatar?: "Query" | "Bang" | "Join" | "Count" | "Mention" | "Pause" | "Split" | "Note" | "Quote" | "Stack" | "Ratio" | "Equal" | "Insert" | "Dash" | "More" }
export declare function TypeAvatar(props: TypeAvatarProps): ReactElement
export declare function TypeAvatarGroup(props: Omit<AvatarGroupProps, 'collection'>): ReactElement

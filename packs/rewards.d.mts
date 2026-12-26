import type { ReactElement } from 'react'
import type { AvatarProps, AvatarGroupProps } from '../react.mjs'
export type RewardsAvatarProps = Omit<AvatarProps, 'collection' | 'avatar'> & { avatar?: "Laurel" | "Seal" | "Prize" | "Crown" | "Medal" | "Bolt" | "Spark" | "Token" | "Pass" | "Gift" | "Tag" | "Bag" | "Cart" | "Tip" | "Rocket" }
export declare function RewardsAvatar(props: RewardsAvatarProps): ReactElement
export declare function RewardsAvatarGroup(props: Omit<AvatarGroupProps, 'collection'>): ReactElement

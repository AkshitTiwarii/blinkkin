import type { ReactElement } from 'react'
import type { Collection, Mark, Options, State } from './blinkkin.mjs'

export interface AvatarProps extends Omit<Options, 'motion'> {
  name?: string
  avatar?: Mark
  collection?: Collection
  interactive?: boolean
  motion?: Options['motion'] | 'hover'
  state?: State
  alt?: string
  className?: string
  src?: string
}

export interface AvatarGroupProps extends Omit<AvatarProps, 'name' | 'avatar' | 'src' | 'alt'> {
  names: readonly string[]
  max?: number
  avoidDuplicates?: boolean
}

export declare function Avatar(props: AvatarProps): ReactElement
export declare function AvatarGroup(props: AvatarGroupProps): ReactElement

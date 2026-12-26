import type { ReactElement } from 'react'
import type { AvatarProps as ClientProps } from './react.mjs'
import type { Options } from './blinkkin.mjs'

export type AvatarProps = Omit<ClientProps, 'src' | 'interactive' | 'motion'> & Pick<Options, 'motion'>
export declare function Avatar(props: AvatarProps): ReactElement

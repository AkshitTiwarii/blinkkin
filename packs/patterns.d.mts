import type { ReactElement } from 'react'
import type { AvatarProps, AvatarGroupProps } from '../react.mjs'
export type PatternsAvatarProps = Omit<AvatarProps, 'collection' | 'avatar'> & { avatar?: "Rotor" | "Offset" | "Synapse" | "Helix" | "Fold" | "Quilt" | "Vortex" | "Optic" | "Nest" | "Chime" | "Knurl" | "Delta" | "Woven" | "Burst" | "Halo" | "Strata" | "Lattice" | "Pillar" | "Turbine" | "Petal" }
export declare function PatternsAvatar(props: PatternsAvatarProps): ReactElement
export declare function PatternsAvatarGroup(props: Omit<AvatarGroupProps, 'collection'>): ReactElement

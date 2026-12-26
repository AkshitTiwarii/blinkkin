import type { ReactElement } from 'react'
import type { AvatarProps, AvatarGroupProps } from '../react.mjs'
export type PrismsAvatarProps = Omit<AvatarProps, 'collection' | 'avatar'> & { avatar?: "Satin" | "Fluorite" | "Flux" | "Ion" | "Sonar" | "Reef" | "Vinyl" | "Trefoil" | "Lumen" | "Eddy" | "Silk" | "Tidal" | "Aster" | "Axon" | "Glint" | "Phase" | "Caldera" | "Orbitals" | "Hertz" | "Velvet" }
export declare function PrismsAvatar(props: PrismsAvatarProps): ReactElement
export declare function PrismsAvatarGroup(props: Omit<AvatarGroupProps, 'collection'>): ReactElement

import type { ReactElement } from 'react'
import type { AvatarProps, AvatarGroupProps } from '../react.mjs'
export type PaperAvatarProps = Omit<AvatarProps, 'collection' | 'avatar'> & { avatar?: "Folio" | "Index" | "Letter" | "Scribe" | "Edition" | "Spine" | "Leaflet" | "Tab" | "Scroll" | "Date" | "Clip" | "Copy" | "Memo" | "Box" | "Draft" }
export declare function PaperAvatar(props: PaperAvatarProps): ReactElement
export declare function PaperAvatarGroup(props: Omit<AvatarGroupProps, 'collection'>): ReactElement

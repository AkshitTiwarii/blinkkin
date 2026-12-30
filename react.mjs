/*! blinkkin v0.6.1 | MIT License | https://akshittiwari.cv */
'use client'

import { createElement as h, useEffect, useId, useRef, useState } from 'react'
import { blinkkin, cards, mountBlinkkin, regions } from './blinkkin.mjs'
import { pixels, resolveName, scopeSvg } from './avatar.mjs'

/** Render an animated Blinkkin avatar in React.
 * @see https://akshittiwari.cv
 * @author Akshit Tiwari
 */
export function Avatar(props) {
  const { state = 'Idle', alt = '', interactive = false, className, src,
    motion, shape, season, palette, speed, accent, eyes, marks, mirror } = props
  const name = resolveName(props)
  const size = pixels(props.size)
  const host = useRef(null)
  const actor = useRef(null)
  const current = useRef(state)
  const [failed, setFailed] = useState(null)
  const [hover, setHover] = useState(false)
  const photo = src && src !== failed
  const playback = motion === 'hover' ? (hover ? 'Animated' : 'Still') : motion
  const id = useId()
  // The initial markup is identical on server and client. After hydration
  // the mounted actor owns the SVG and handles reduced motion and cleanup.
  const [initial] = useState(() => {
    const prefix = 'bk-' + Array.from(id, ch => ch.codePointAt(0).toString(16)).join('-')
    return { __html: scopeSvg(blinkkin(name, state, {
      size, shape, season: season === 'Auto' ? 'None' : season,
      palette, accent, eyes, marks, mirror, motion: 'Still'
    }), prefix) }
  })
  useEffect(() => {
    current.current = state
    actor.current?.setState(state)
  }, [state])
  useEffect(() => {
    if (photo) return
    const mark = mountBlinkkin(host.current, name, current.current, {
      size, interactive, shape, season, palette, speed, accent, eyes, marks, mirror, motion: playback
    })
    actor.current = mark
    return () => { mark.destroy(); actor.current = null }
  }, [photo, name, size, interactive, shape, season, palette, speed, accent, eyes, marks, mirror, playback])

  const art = photo ? h('img', { src, width: size, height: size, alt, className, onError: () => setFailed(src) })
    : h('span', {
    ref: host, className, role: alt ? 'img' : undefined,
    'aria-label': alt || undefined, 'aria-hidden': !alt || undefined,
    style: { display: 'inline-block', width: size, height: size, verticalAlign: 'middle' },
    onPointerEnter: motion === 'hover' ? () => setHover(true) : undefined,
    onPointerLeave: motion === 'hover' ? () => setHover(false) : undefined,
    dangerouslySetInnerHTML: initial
  })
  if (props.showCredit !== true) return art
  return h('span', { style: { position: 'relative', display: 'inline-block', paddingBottom: 26 } }, art,
    h('a', { href: 'https://akshittiwari.cv', target: '_blank', rel: 'noopener',
      style: { position: 'absolute', bottom: 0, right: 0, whiteSpace: 'nowrap', font: '12px/2 system-ui', color: 'inherit', textDecoration: 'underline' }
    }, 'Built with Blinkkin'))
}

export function AvatarGroup({ names, max = 5, avoidDuplicates = false, ...props }) {
  const [expanded, setExpanded] = useState(false)
  const limit = Math.max(1, Math.floor(max) || 1)
  const visible = expanded ? names : names.slice(0, limit)
  const used = new Set()
  const pool = props.collection ? cards.filter(c => regions[c.r] === props.collection) : cards
  const avatars = visible.map((name, i) => {
    let avatar = resolveName({ name, collection: props.collection })
    if (avoidDuplicates && used.has(avatar)) {
      avatar = pool.find(c => !used.has(c.name))?.name ?? avatar
    }
    used.add(avatar)
    return h('span', { key: i, title: name }, h(Avatar, { ...props, name, avatar, alt: name }))
  })
  const more = names.length > limit && h('button', {
    type: 'button', 'aria-expanded': expanded, onClick: () => setExpanded(!expanded),
    'aria-label': expanded ? 'Show fewer avatars' : 'Show all avatars'
  }, expanded ? 'Less' : '+' + (names.length - limit))
  return h('span', { role: 'group', 'aria-label': 'Avatars',
    style: { display: 'inline-flex', alignItems: 'center', flexWrap: 'wrap', gap: 4 }
  }, avatars, more)
}

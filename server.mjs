/*! blinkkin v0.6.1 | MIT License | https://akshittiwari.cv */
import { createElement as h } from 'react'
import { blinkkin } from './blinkkin.mjs'
import { pixels, resolveName, scopeSvg } from './avatar.mjs'

export function Avatar(props) {
  const { alt = '', state = 'Idle', className } = props
  const size = pixels(props.size)
  const name = resolveName(props)
  function image(motion) {
    const svg = blinkkin(name, state, { ...props, size, motion })
    return 'data:image/svg+xml,' + encodeURIComponent(scopeSvg(svg, 'bk'))
  }
  return h('picture', null,
    h('source', { media: '(prefers-reduced-motion: reduce)', srcSet: image('Still') }),
    h('img', { alt, className, width: size, height: size, src: image(props.motion) })
  )
}

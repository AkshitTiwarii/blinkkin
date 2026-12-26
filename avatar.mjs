import { cards, getBlinkkin } from './blinkkin.mjs'

export function resolveName({ name = 'Pivot', avatar, collection }) {
  if (avatar !== undefined) {
    const mark = cards[getBlinkkin(avatar, collection)]
    if (mark.name !== avatar) throw new Error('Unknown Blinkkin mark in this collection')
    return mark.name
  }
  return cards[getBlinkkin(name, collection)].name
}

export function pixels(value) {
  return Math.min(2048, Math.max(16, Math.round(Number(value) || 40)))
}

// Inline gradients and clip paths need document-unique IDs. Rewrite only
// references emitted by the renderer, in definition order for hydration.
export function scopeSvg(svg, prefix) {
  const ids = new Map()
  for (const [, id] of svg.matchAll(/ id="([^"]+)"/g)) ids.set(id, prefix + '-' + ids.size)
  return svg.replace(/( id="|href="#|url\(#)([^")]+)/g,
    (text, attr, id) => ids.has(id) ? attr + ids.get(id) : text)
}

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createElement as h, act, StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { parseHTML } from 'linkedom'
import { getBlinkkin, regions, cards } from '@akshittiwarii/blinkkin'
import { Avatar } from '@akshittiwarii/blinkkin/react'
import { Avatar as ServerAvatar } from '@akshittiwarii/blinkkin/server'
import { FacesAvatar, FacesAvatarGroup } from '@akshittiwarii/blinkkin/faces'

test('Collection imports select from the correct pool and have stable server markup', async () => {
  for (const collection of regions) {
    const pack = await import('@akshittiwarii/blinkkin/' + collection.toLowerCase())
    const Component = pack[collection + 'Avatar']
    const index = getBlinkkin('Maria Mitchell', collection)
    assert.equal(regions[cards[index].r], collection)
    const props = { name: 'Maria Mitchell', size: 56, interactive: true }
    const html = renderToString(h(Component, props))
    assert(html.includes(cards[index].name + ' · Idle'))
    assert(html.includes('width="56"'))
    assert.equal(html, renderToString(h(Component, props)))
    assert.equal(typeof pack[collection + 'AvatarGroup'], 'function')
  }
  assert.throws(() => renderToString(h(FacesAvatar, { avatar: 'Pivot' })))
  const inline = renderToString(h('div', null, h(Avatar,{avatar:'Satin'}),h(Avatar,{avatar:'Satin'})))
  const ids = Array.from(inline.matchAll(/ id="([^"]+)"/g), m => m[1])
  assert(ids.length && new Set(ids).size === ids.length)
  const picture = renderToString(h(ServerAvatar, {name:'Maria Mitchell', collection:'Faces'}))
  assert(picture.includes('prefers-reduced-motion') && picture.includes('data:image/svg+xml'))
})

test('React hydrates, updates the face, handles photo failure, expands a group and releases listeners', async () => {
  const component = state => h(StrictMode, null, h(FacesAvatar, {
    name: 'Maria Mitchell', size:56, state, interactive:true, alt:'Member'
  }))
  const {window,document} = parseHTML('<!doctype html><html><body><main>'+renderToString(component('Idle'))+'</main></body></html>')
  const listeners = new Set()
  const media = {matches:false,addEventListener:(type,fn)=>listeners.add(fn),removeEventListener:(type,fn)=>listeners.delete(fn)}
  Object.assign(globalThis, { window, document, IS_REACT_ACT_ENVIRONMENT:true,
    matchMedia:()=>media, requestAnimationFrame:fn=>setTimeout(()=>fn(performance.now()),10),cancelAnimationFrame:clearTimeout })
  window.location = {protocol:'http:'}
  const {hydrateRoot} = await import('react-dom/client')
  let root
  const container = document.querySelector('main'), errors=[]
  await act(async () => { root = hydrateRoot(container,component('Idle'), {onRecoverableError:e=>errors.push(e)}) })
  assert.equal(errors.length,0)
  assert(container.querySelector('animateTransform'))
  assert.equal(container.firstElementChild.getAttribute('aria-label'),'Member')
  await act(async () => root.render(component('Success')))
  assert(container.innerHTML.includes(' · Success'))
  media.matches=true
  for(const f of listeners) f()
  assert(!container.querySelector('animateTransform'))
  await act(async () => root.render(h(FacesAvatar,{src:'missing.png',avatar:'Mira'})))
  await act(async () => container.querySelector('img').dispatchEvent(new window.Event('error')))
  assert(container.innerHTML.includes('Mira · Idle'))
  await act(async () => root.render(h(FacesAvatarGroup,{names:['A','A','A'],max:2,avoidDuplicates:true})))
  assert.equal(container.querySelectorAll('svg').length,2)
  await act(async () => container.querySelector('button').click())
  assert.equal(new Set(Array.from(container.querySelectorAll('svg'),el=>el.getAttribute('aria-label'))).size,3)
  await act(async () => root.unmount())
  assert.equal(listeners.size,0)
})


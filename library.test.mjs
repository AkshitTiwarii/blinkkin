import test from 'node:test'
import assert from 'node:assert/strict'
import { blinkkin, cards, getBlinkkin, states } from './blinkkin.mjs'

test('Stable names and safe option handling', () => {
  assert.equal(getBlinkkin(' Pivot '),0)
  assert.equal(getBlinkkin('Demo'),getBlinkkin('demo'))
  assert.throws(()=>blinkkin('Pivot','Unlisted'))
  assert(!blinkkin('Pivot','Idle',{accent:'url(external)'}).includes('external'))
})
for (const {name} of cards) test(name+' silhouettes, states and motion',()=>{
  const bodies = new Set()
  for(const shape of ['Native','Circle','Squircle','Square']){
    for(const state of states){
      const animated=blinkkin(name,state,{shape})
      const still=blinkkin(name,state,{shape,motion:'Still'})
      assert(!/NaN|undefined|Infinity/.test(animated))
      assert(animated.includes('<animateTransform'))
      assert(!still.includes('<animate'))
      if(shape!=='Native')assert(still.includes('viewBox="0 0 120 120"'))
      bodies.add(still)
    }
  }
  assert.equal(bodies.size,48)
})

import { readFileSync, readdirSync } from 'node:fs'
test('Standalone files match the renderer', async () => {
  // Fresh module resets sequential clip IDs to match the export order.
  const {blinkkin}=await import('./blinkkin.mjs?standalone')
  const dir = new URL('./svg/',import.meta.url)
  assert.equal(readdirSync(dir).length, cards.length)
  for (const { name } of cards) {
    const file = new URL(name.toLowerCase()+'.svg',dir)
    assert.equal(readFileSync(file,'utf8').trimEnd(),blinkkin(name,'Idle'))
  }
})

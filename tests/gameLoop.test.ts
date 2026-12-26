import { describe, expect, test } from 'vitest'
import { GameLoop, type GameLoopUIState } from '../src/engine/gameLoop'

describe('game loop controls', () => {
  test('reset restores the active preset instead of the default preset', () => {
    const loop = new GameLoop()
    const states: GameLoopUIState[] = []
    loop.onStateChange((state) => states.push(state))

    loop.loadPreset('uniformity')
    loop.clearAll()
    loop.reset()

    expect(states.at(-1)?.aliveElectronCount).toBe(5)
    expect(states.at(-1)?.alivePhotonCount).toBe(0)
  })

  test('switching to Select cancels a pending electron drag', () => {
    const loop = new GameLoop()
    Object.assign(loop, {
      resolvePointer: () => ({ panel: 'electron', world: { x: 0.5, y: 0.5 }, hitId: null })
    })
    loop.setTool('electron')
    loop.onPointerDown(10, 10)
    expect(loop['preview']).not.toBeNull()

    loop.setTool('select')
    loop.onPointerUp(10, 10)
    loop.onPointerMove(15, 15)
    expect(loop['preview']).toBeNull()
  })

  test('preset transitions clear stale selection state', () => {
    const loop = new GameLoop()
    const states: GameLoopUIState[] = []
    loop.onStateChange((state) => states.push(state))

    loop.loadPreset('uniformity')
    loop.select('1')
    loop.loadPreset('mirror')

    expect(states.at(-1)?.selected).toBeNull()
  })
})

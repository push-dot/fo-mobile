import { deleteTextFile, readTextFile, writeTextFile } from './text-file'
import type { PersistGate } from './types'

const fileOf = (key: string) => `${key}.json`

export const readSnapshot = async <T>(dir: string, key: string, parse: (raw: string | null) => T | null) => parse(await readTextFile(dir, fileOf(key)))

export const writeSnapshot = (dir: string, key: string, value: unknown) => writeTextFile(dir, fileOf(key), JSON.stringify(value))

export const clearSnapshot = (dir: string, key: string) => deleteTextFile(dir, fileOf(key))

export const createPersistGate = (currentOwner: () => string | null | undefined): PersistGate => {
  let generation = 0
  return {
    bumpGeneration: () => {
      generation += 1
    },
    currentGeneration: () => generation,
    currentOwner,
  }
}

export const isGateCurrent = (gate: PersistGate, owner: string, generation: number) =>
  generation === gate.currentGeneration() && gate.currentOwner() === owner

import { Directory, File, Paths } from 'expo-file-system'

const dirOf = (dir: string) => new Directory(Paths.document, dir)

export const readTextFile = async (dir: string, name: string): Promise<string | null> => {
  try {
    const file = new File(dirOf(dir), name)
    return file.exists ? await file.text() : null
  } catch {
    return null
  }
}

export const writeTextFile = async (dir: string, name: string, text: string) => {
  try {
    dirOf(dir).create({ intermediates: true, idempotent: true })
    await new File(dirOf(dir), name).write(text)
  } catch {
  }
}

export const deleteTextFile = async (dir: string, name: string) => {
  try {
    const file = new File(dirOf(dir), name)
    if (file.exists) file.delete()
  } catch {
  }
}

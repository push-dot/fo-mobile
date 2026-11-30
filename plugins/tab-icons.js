// Native tab bar icons loaded from PNG sources arrive one tab at a time; asset catalog images load by name at once.
const fs = require('fs')
const path = require('path')
const { withDangerousMod } = require('expo/config-plugins')

const SOURCE = 'assets/tabs'
const SCALES = ['', '@2x', '@3x']
const ORIGINAL = /^tab-agent/

const imageNames = (dir) => [...new Set(fs.readdirSync(dir).filter((f) => f.endsWith('.png')).map((f) => f.replace(/(@[23]x)?\.png$/, '')))]

const writeImageSet = (dir, catalog, name) => {
  const set = path.join(catalog, `${name}.imageset`)
  fs.mkdirSync(set, { recursive: true })
  const images = SCALES.map((suffix, i) => {
    const file = `${name}${suffix}.png`
    if (!fs.existsSync(path.join(dir, file))) throw new Error(`tab-icons: missing ${SOURCE}/${file}`)
    fs.copyFileSync(path.join(dir, file), path.join(set, file))
    return { idiom: 'universal', filename: file, scale: `${i + 1}x` }
  })
  const contents = {
    images,
    info: { author: 'xcode', version: 1 },
    properties: { 'template-rendering-intent': ORIGINAL.test(name) ? 'original' : 'template' },
  }
  fs.writeFileSync(path.join(set, 'Contents.json'), `${JSON.stringify(contents, null, 2)}\n`)
}

module.exports = (config) =>
  withDangerousMod(config, [
    'ios',
    (config) => {
      const { projectRoot, platformProjectRoot, projectName } = config.modRequest
      const dir = path.join(projectRoot, SOURCE)
      const catalog = path.join(platformProjectRoot, projectName, 'Images.xcassets')
      for (const name of imageNames(dir)) writeImageSet(dir, catalog, name)
      return config
    },
  ])
